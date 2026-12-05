#!/usr/bin/env python3
"""Build the webOS ipk. Usage: scripts/build-ipk.py VERSION OUTFILE [APPDIR]

Writes the archive the way ares-package does, because the TV's installer is
strict ("ipk verified failed" otherwise): ar members named without a trailing
slash, mode 100644, uid/gid 0, tar paths without a leading "./".
"""
import io, os, sys, tarfile, time, gzip

ID = "io.byoplayer.tv"
APP_ITEMS = ["LICENSE", "README.md", "appinfo.json", "index.html", "manifest.webmanifest",
             "package.json", "assets", "css", "fonts", "js"]


def add_tree(tar, src, arc):
    if os.path.isdir(src):
        ti = tarfile.TarInfo(arc + "/"); ti.type = tarfile.DIRTYPE; ti.mode = 0o755
        ti.mtime = int(time.time()); tar.addfile(ti)
        for n in sorted(os.listdir(src)):
            add_tree(tar, os.path.join(src, n), arc + "/" + n)
    else:
        data = open(src, "rb").read()
        ti = tarfile.TarInfo(arc); ti.size = len(data); ti.mode = 0o644
        ti.mtime = int(time.time()); tar.addfile(ti, io.BytesIO(data))


def mkdirs(tar, paths):
    for p in paths:
        ti = tarfile.TarInfo(p + "/"); ti.type = tarfile.DIRTYPE; ti.mode = 0o755
        ti.mtime = int(time.time()); tar.addfile(ti)


def targz(fill):
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb", mtime=0) as gz:
        with tarfile.open(fileobj=gz, mode="w", format=tarfile.GNU_FORMAT) as t:
            fill(t)
    return buf.getvalue()


def main():
    version, out = sys.argv[1], sys.argv[2]
    root = sys.argv[3] if len(sys.argv) > 3 else "."
    app = "usr/palm/applications/" + ID
    svc = "usr/palm/services/" + ID + ".service"
    pkg = "usr/palm/packages/" + ID
    pinfo = ('{\n  "id": "%s",\n  "version": "%s",\n  "app": "%s",\n  "services": [\n    "%s.service"\n  ]\n}\n'
             % (ID, version, ID, ID)).encode()

    def data(t):
        mkdirs(t, ["usr", "usr/palm", "usr/palm/applications", app, "usr/palm/packages", pkg,
                   "usr/palm/services", svc])
        for n in APP_ITEMS:
            add_tree(t, os.path.join(root, n), app + "/" + n)
        sd = os.path.join(root, "services", ID + ".service")
        for n in sorted(os.listdir(sd)):
            add_tree(t, os.path.join(sd, n), svc + "/" + n)
        ti = tarfile.TarInfo(pkg + "/packageinfo.json"); ti.size = len(pinfo); ti.mode = 0o644
        ti.mtime = int(time.time()); t.addfile(ti, io.BytesIO(pinfo))

    data_gz = targz(data)
    control = ("Package: %s\nVersion: %s\nSection: misc\nPriority: optional\nArchitecture: all\n"
               "Installed-Size: %d\nMaintainer: N/A <nobody@example.com>\nDescription: This is a webOS application.\n"
               "webOS-Package-Format-Version: 2\nwebOS-Packager-Version: x.y.x\n"
               % (ID, version, len(data_gz))).encode()

    def ctl(t):
        ti = tarfile.TarInfo("control"); ti.size = len(control); ti.mode = 0o644
        ti.mtime = int(time.time()); t.addfile(ti, io.BytesIO(control))

    parts = [("debian-binary", b"2.0\n"), ("control.tar.gz", targz(ctl)), ("data.tar.gz", data_gz)]
    ts = str(int(time.time()))
    blob = b"!<arch>\n"
    for name, b in parts:
        hdr = "%-16s%-12s%-6s%-6s%-8s%-10s`\n" % (name, ts, "0", "0", "100644", len(b))
        assert len(hdr) == 60
        blob += hdr.encode() + b + (b"\n" if len(b) % 2 else b"")
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "wb").write(blob)


main()
