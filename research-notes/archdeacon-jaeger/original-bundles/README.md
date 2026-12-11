# Original reproducibility bundles

These are the original files from the experiment batches. The large four-edge-cut ZIP is split byte-for-byte into numbered parts to preserve the complete 14.6 MB certificate (including both large text witness files). Reassemble and verify the original:

```sh
cat four-edge-cut-certificate-parts/part-[0-9][0-9] > Orientable-5CDC-four-edge-cut-certificates.zip
sha256sum -c SHA256SUMS
unzip Orientable-5CDC-four-edge-cut-certificates.zip -d four-edge-cut-replay
```

Per-part hashes are also available in the parts directory. The small companion scripts are readable without unpacking the ZIP.
