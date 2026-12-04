# Flags v3: runbook for the drawing lanes

Worker 7 owns flags v3 (owner answer 247).
A drawing lane only draws: it runs the job files worker 7 sends, then sends back the log.
Worker 7 reviews every flag at full size, 41x26 and 10x7, and alone reviews, removes old files and installs.

## What you get

A job file: `docs/plans/flags_v2/production/v3/jobs/<group>_<part>.json`.
It is a list of jobs, one flag each, already built and checked by worker 7: asset name, brief and real references.
Never edit a job, its brief or its references, and never write a brief of your own.

## How to run it

Run from the repository root. Use three processes at once, each on its own third of the job file and each writing its own log, and never more than three:

```
node docs/plans/flags_v2/scripts/flagrun.mjs "<repo root, Windows path>" <job file> <log file> v1
```

- To split a job file into thirds, set `ONLY` to a comma list of asset names for each process.
  For example, take every third job by index: jobs 0, 3, 6 and so on in the first process.
- Write the logs to `docs/plans/flags_v2/production/v3/logs/<group>_<part>_lane<N>_<k>.jsonl`, where k is 1 to 3.
- The runner always uses the newest installed hoi4-imagegen. It never pins a version, so don't pass one.
- It uses only provider `chatgpt_login` with model `gpt-6-luna`. Never change either.
- One flag per request (answer 232). Never batch flags into one image.
- Each job's idempotency key is `flags_v3-<asset>-<version>`. A rerun with the same version returns the stored flag instead of drawing it again. So, after a stop, rerun the same command: it continues without paying twice.

## Stop rules

The runner stops by itself on a sign-in, ledger or rate-limit (429) error and prints `STOP`.
When you see `STOP`, or any sign-out or 429 message:

1. Stop all three of your processes at once. Kill only your own processes, by their exact command line.
2. Never sign in yourself.
3. Send worker 7 one message: the error text, the job file, and the last asset in each log.
4. Wait for worker 7's word before running again.

## When a job file is done

Send worker 7 one message with:

- the job file;
- the three log paths;
- the counts from the logs: jobs, `ok` with `valid`, and failed with the stage and error.

Don't review, judge, redraw, process again or install anything.
Never touch `.hoi4-imagegen/ledger.jsonl`, `gfx/flags/` or any other file.
Never commit.
