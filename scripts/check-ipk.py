#!/usr/bin/env python3
"""Check an .ipk is in the layout the webOS installer accepts.
Usage: scripts/check-ipk.py FILE.ipk

Checks: ar member names (no trailing slash), member mode 100644, the three
members in order, tar paths without a leading "./", required files present,
and that the versions in appinfo.json, package.json, js/config.js and the
package control file all agree. Exits 1 on the first problem.
"""
import io, json, re, sys, tarfile

ID = "io.byoplayer.tv"
APP = "usr/palm/applications/" + ID + "/"


def fail(msg):
    print("FAIL: " + msg)
    sys.exit(1)


def members(blob):
    if blob[:8] != b"!<arch>\n":
        fail("not an ar archive")
    pos, out = 8, []
    while pos < len(blob):
        h = blob[pos:pos + 60]
        if len(h) < 60 or h[58:60] != b"`\n":
            fail("bad ar header at byte %d" % pos)
        name = h[0:16].decode().rstrip()
        mode = h[40:48].decode().strip()
        size = int(h[48:58].decode())
        data = blob[pos + 60:pos + 60 + size]
        out.append((name, mode, data))
        pos += 60 + size + (size % 2)
    return out


def tar_files(data):
    t = tarfile.open(fileobj=io.BytesIO(data), mode="r:gz")
    return t, t.getnames()


def main():
    blob = open(sys.argv[1], "rb").read()
    ms = members(blob)
    if [m[0] for m in ms] != ["debian-binary", "control.tar.gz", "data.tar.gz"]:
        fail("ar members must be debian-binary, control.tar.gz, data.tar.gz; got %s" % [m[0] for m in ms])
    for name, mode, _ in ms:
        if name.endswith("/"):
            fail("ar member name %r ends with a slash" % name)
        if mode != "100644":
            fail("ar member %s has mode %s, expected 100644" % (name, mode))
    if ms[0][2] != b"2.0\n":
        fail("debian-binary must contain 2.0")
    ct, cnames = tar_files(ms[1][2])
    dt, dnames = tar_files(ms[2][2])
    for n in cnames + dnames:
        if n.startswith("./") or n.startswith("/"):
            fail("tar path %r must not start with ./ or /" % n)
    need = [APP + f for f in ("appinfo.json", "index.html", "js/app.js", "js/config.js", "css/app.css")]
    need += ["usr/palm/packages/" + ID + "/packageinfo.json",
             "usr/palm/services/" + ID + ".service/services.json"]
    for n in need:
        if n not in dnames:
            fail("missing from data.tar.gz: " + n)
    read = lambda tf, n: tf.extractfile(n).read().decode()
    vers = {
        "appinfo.json": json.loads(read(dt, APP + "appinfo.json"))["version"],
        "package.json": json.loads(read(dt, APP + "package.json"))["version"],
        "js/config.js": re.search(r'version:\s*"([^"]+)"', read(dt, APP + "js/config.js")).group(1),
        "packageinfo.json": json.loads(read(dt, "usr/palm/packages/" + ID + "/packageinfo.json"))["version"],
        "control": re.search(r"^Version: (.+)$", read(ct, "control"), re.M).group(1),
    }
    if len(set(vers.values())) != 1:
        fail("version mismatch: %s" % vers)
    print("OK: %s, version %s, %d files in data.tar.gz" % (sys.argv[1], vers["control"], len(dnames)))


main()
