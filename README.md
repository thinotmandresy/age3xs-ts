<p align="center">
  <img src="age3logo.png" />
</p>

# XS Linter

## What is XS?

XS is the scripting language used in Age of Empires III (2007) to build custom
maps, AI (bot) behavior, and triggers. If you're new to the language, you can
refer to guide: [The XS Language](https://aoe3mc.github.io/ai-guide/xs/).

## Why this project?

Spotting syntax errors in XS is notoriously tedious: enable the developer mode,
launch the game, start a standard game, check the dump file, locate the last
compiled function or rule, comment out sections of the source, restart the game
and repeat until the issue is found.

This project provides a linter, i.e. a tool that analyzes XS scripts and
reports syntax errors and other issues, pointing to the exact file, line and
column where the problem is located. No more of the annoying trial-and-error
process!

## Usage

> For a full list of features and the development roadmap, check out the
> [Age3XS Roadmap page](ROADMAP.md).

The project is still in early development, but it's at a useful stage already.
To use the linter, you first need to install [Deno](https://deno.land/).

Then, clone this repository:

```bash
git clone https://github.com/thinotmandresy/age3xs-ts.git
cd age3xs-ts
```

After that, you can lint your script with the following command:

```bash
deno task run [options] "path/to/your/script.xs"
```

> [!NOTE]
> A binary release is planned for the future, so you won't need to install Deno
> then. But for now, it's required to run the project.

### Options

- `-c, --config=<path>`: Path to a configuration file.
- `-r, --root=<path>`: Root directory used to resolve non-relative includes.
  Defaults to the directory containing the entry script.
- `-e, --edition=<edition>`: `definitive` (default) or `legacy` (for the 2007
  edition).
- `-t, --script-type=<type>`: `rm` for random maps (default), `tr` for triggers,
  `ai` for AI scripts.
- `-p, --policy=<policy>`:
  - `strict` (default): considers all warnings as errors.
  - `moderate`: shows warnings but doesn't treat them as errors.
  - `lenient`: ignores warnings.
- `-a, --ai-dump-path=<path>`: Optional folder path relative to
  `%USERPROFILE%\Documents\My Games` containing an `Age3AI*.dmp.txt` dump. For
  example, `--ai-dump-path="Age of Empires 3\AI3"`. For AI scripts, runtime
  variables and syscall functions from the dump are added as built-ins if they
  are not already defined for the selected edition and script type. The CLI
  option overrides `ai-dump-path` in `age3xs.cfg`.
- `-w, --disable-warning=<codes>`: Comma-separated warning codes to disable.

You can also set the path in `age3xs.cfg`:

```ini
ai-dump-path=AoE3 Improvement Mod\AIM
```

### Examples

Lint a random map script for the legacy edition:

```bash
deno task run -e legacy -t rm "RM3/amazonia.xs"
```

## Development

This project uses a hand-written recursive-descent parser implemented in
TypeScript. Any version of Deno should work. Node.js is NOT supported. If you
absolutely need to run it in Node.js, you might need to make some adjustments
to the code.

> [!NOTE]
> Much to my regret, the project is largely undocumented as I did not plan to
> share it initially. I will try to document it progressively.

## Acknowledgements

- [ageekhere](https://github.com/ageekhere) and [AssertiveWall](https://github.com/AssertiveWall20) for their interest in AI scripting. So much of XS knowledge was obtained through our conversations!
- [danielpereira](https://github.com/danielpereira) and KangCliff for the original [UHC Project](https://github.com/danielpereira/AoE3UnHardcoded). The majority of [Legacy Age3 built-ins](https://github.com/danielpereira/AoE3UnHardcoded/blob/master/Documentation/Include/syscalls.h) are listed in the UHC codebase, which is saving me a lot of time!
- The entire modding council for years of shared knowledge and resources.
