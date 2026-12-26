# Undo the last commit but keep the changes

```sh
git reset --soft HEAD~1
```

The commit goes away and its changes stay staged. Best used before pushing, since it rewrites history.
