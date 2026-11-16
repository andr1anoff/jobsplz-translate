# translate

A small batch translator: German text in, English, Russian and Ukrainian out.
It runs [TranslateGemma](https://huggingface.co/google/translategemma-4b-it)
(4B or 12B, GGUF via [llama.cpp](https://github.com/ggml-org/llama.cpp)) on a
GitHub Actions runner and checks that the model worked before returning a
result: same number of lines, no empty line, a sane length, the right script.
Checks on the content of a text are left to the caller.

- `worker.mjs` — reads a batch file, translates, writes results
- `validate.mjs` — checks that the model worked
- `.github/workflows/translate.yml` — one runner per batch file, started by hand

TranslateGemma is subject to the [Gemma Terms of Use](https://ai.google.dev/gemma/terms).
