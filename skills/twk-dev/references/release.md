# Prepare for submission

Identify the target service, environment and output directory from the project's release configuration. Build the intended variant. Inspect the actual artifact, including entry page, referenced assets, helper, lazy chunks, fonts, themes and any return pages. Confirm the portal's current expected root layout and archive format. Exclude credentials, mock profiles, source maps with private source and development endpoints.

Run the [offline checker](../scripts/inspect_package.py) with Python 3.9+ from the skill directory. Supply a static output directory or ZIP. Paths inside the package are case-sensitive.

```sh
python scripts/inspect_package.py /path/to/build.zip --entry index.html --require twkhelper/twkhelper.js
```

Repeat --require for project-specific assets. Use --entry for a different entry path. The tool lists the largest resources, total uncompressed bytes and ZIP bytes when available. It never extracts files or submits a build.

The technical guide states a **2 MB static resource limit** without defining the byte convention or whether to measure an archive or expanded resources. Recheck the current portal before making a compliance decision. Example for a separately confirmed decimal ZIP budget: `--metric archive --limit-bytes 2000000`. Use expanded or largest only when that is the intended measure. Without an explicit budget the checker reports sizes only. Exit 0 means requested local checks passed, 1 means findings, 2 means invalid input.

Test the exact candidate on the host, including failure and return paths. Record artifact hash, environment, measurements, outstanding evidence and a known-good rollback version. Deliver the report locally.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Tools](https://devportal.tawakkalna.sa/embedded-services/testing-tools/).
