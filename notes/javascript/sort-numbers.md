# Array.sort compares numbers as text by default

```js
[10, 9, 1].sort();                // [1, 10, 9]
[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]
```

Without a compare function, items are converted to strings first, so `"10"` comes before `"9"`.
