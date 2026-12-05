#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ES6_KEYWORDS = {
  "let": true,
  "const": true,
  "class": true,
  "extends": true,
  "super": true,
  "import": true,
  "export": true,
  "async": true,
  "await": true,
  "yield": true
};

var REGEX_PREFIX_KEYWORDS = {
  "return": true,
  "typeof": true,
  "void": true,
  "delete": true,
  "throw": true,
  "case": true,
  "in": true,
  "instanceof": true,
  "new": true,
  "else": true,
  "do": true
};

var REGEX_PREFIX_PUNCT = "=([,;:!?~{}+-*&|^<>%";

function scanEs5(src, file) {
  var errors = [];
  var i = 0;
  var n = src.length;
  var line = 1;
  var lineStart = 0;
  var prevKind = "start"; // start | ident | num | str | regex | close | punct
  var prevVal = "";

  function report(msg, atLine, atCol) {
    errors.push(file + ":" + atLine + ":" + atCol + ": " + msg);
  }

  function canStartRegex() {
    if (prevKind === "start") return true;
    if (prevKind === "ident" && REGEX_PREFIX_KEYWORDS[prevVal]) return true;
    if (prevKind === "punct" && REGEX_PREFIX_PUNCT.indexOf(prevVal) !== -1) return true;
    return false;
  }

  while (i < n) {
    var ch = src[i];

    if (ch === "\n") {
      line++;
      lineStart = i + 1;
      i++;
      continue;
    }

    if (ch === " " || ch === "\t" || ch === "\r" || ch === "\f" || ch === "\v") {
      i++;
      continue;
    }

    var col = i - lineStart + 1;

    // Line comment
    if (ch === "/" && src[i + 1] === "/") {
      i += 2;
      while (i < n && src[i] !== "\n") i++;
      continue;
    }

    // Block comment
    if (ch === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) {
        if (src[i] === "\n") {
          line++;
          lineStart = i + 1;
        }
        i++;
      }
      i += 2;
      continue;
    }

    // String literal
    if (ch === "'" || ch === '"') {
      var quote = ch;
      i++;
      while (i < n && src[i] !== quote) {
        if (src[i] === "\\") {
          if (src[i + 1] === "\n") {
            line++;
            lineStart = i + 2;
          }
          i += 2;
        } else {
          if (src[i] === "\n") {
            line++;
            lineStart = i + 1;
          }
          i++;
        }
      }
      i++;
      prevKind = "str";
      prevVal = quote;
      continue;
    }

    // Template literal (ES6+)
    if (ch === "`") {
      report("template literal (`) is not supported in ES5", line, col);
      i++;
      prevKind = "str";
      prevVal = "`";
      continue;
    }

    // Regex literal
    if (ch === "/" && canStartRegex()) {
      i++;
      var inClass = false;
      while (i < n) {
        if (src[i] === "\\") {
          i += 2;
          continue;
        }
        if (src[i] === "[") inClass = true;
        else if (src[i] === "]") inClass = false;
        else if (src[i] === "/" && !inClass) {
          i++;
          break;
        } else if (src[i] === "\n") {
          line++;
          lineStart = i + 1;
          break;
        }
        i++;
      }
      while (i < n && /[a-z]/i.test(src[i])) i++;
      prevKind = "regex";
      prevVal = "/";
      continue;
    }

    // Multi-char ES6+ operators
    if (ch === "=" && src[i + 1] === ">") {
      report("arrow function (=>) is not supported in ES5", line, col);
      i += 2;
      prevKind = "punct";
      prevVal = "=";
      continue;
    }
    if (ch === "?" && src[i + 1] === "." && !/[0-9]/.test(src[i + 2] || "")) {
      report("optional chaining (?.) is not supported in ES5", line, col);
      i += 2;
      prevKind = "punct";
      prevVal = ".";
      continue;
    }
    if (ch === "?" && src[i + 1] === "?") {
      report("nullish coalescing (??) is not supported in ES5", line, col);
      i += 2;
      prevKind = "punct";
      prevVal = "?";
      continue;
    }
    if (ch === "." && src[i + 1] === "." && src[i + 2] === ".") {
      report("spread/rest (...) is not supported in ES5", line, col);
      i += 3;
      prevKind = "punct";
      prevVal = ".";
      continue;
    }
    if (ch === "*" && src[i + 1] === "*") {
      report("exponentiation (**) is not supported in ES5", line, col);
      i += 2;
      prevKind = "punct";
      prevVal = "*";
      continue;
    }

    // Identifier / keyword
    if (/[a-zA-Z_$]/.test(ch)) {
      var start = i;
      i++;
      while (i < n && /[a-zA-Z0-9_$]/.test(src[i])) i++;
      var word = src.slice(start, i);
      if (ES6_KEYWORDS[word] && prevVal !== ".") {
        // Allow keyword used as object property key (followed by ':')
        var j = i;
        while (j < n && (src[j] === " " || src[j] === "\t")) j++;
        if (src[j] !== ":") {
          report("ES6+ keyword '" + word + "' is not supported in ES5", line, col);
        }
      }
      prevKind = "ident";
      prevVal = word;
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      while (i < n && /[0-9a-fA-FxXoObB_.]/.test(src[i])) i++;
      prevKind = "num";
      prevVal = "0";
      continue;
    }

    // Punctuation
    if (ch === ")" || ch === "]" || ch === "}") {
      prevKind = "close";
    } else {
      prevKind = "punct";
    }
    prevVal = ch;
    i++;
  }

  return errors;
}

function defaultTargets() {
  var targets = [];
  var jsDir = "js";
  if (fs.existsSync(jsDir)) {
    fs.readdirSync(jsDir).sort().forEach(function (f) {
      if (f.endsWith(".js") && f !== "hls.min.js") {
        targets.push(path.join(jsDir, f));
      }
    });
  }
  var svcDir = path.join("services", "io.byoplayer.tv.service");
  if (fs.existsSync(svcDir)) {
    fs.readdirSync(svcDir).sort().forEach(function (f) {
      if (f.endsWith(".js")) {
        targets.push(path.join(svcDir, f));
      }
    });
  }
  return targets;
}

function main() {
  var files = process.argv.slice(2);
  if (files.length === 0) {
    files = defaultTargets();
  }
  if (files.length === 0) {
    console.error("No target JS files found.");
    process.exit(1);
  }

  var allErrors = [];
  files.forEach(function (file) {
    var src = fs.readFileSync(file, "utf8");
    try {
      new vm.Script(src, { filename: file });
    } catch (err) {
      allErrors.push(file + ": syntax error: " + err.message);
      return;
    }
    allErrors = allErrors.concat(scanEs5(src, file));
  });

  if (allErrors.length > 0) {
    allErrors.forEach(function (e) { console.error(e); });
    process.exit(1);
  }
  console.log("ES5 check passed (" + files.length + " files).");
}

main();
