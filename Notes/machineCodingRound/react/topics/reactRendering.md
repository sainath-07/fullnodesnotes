Good question! The confusion is between **updating the same reference** and **updating a primitive value**. React handles them differently because objects/arrays and primitives are compared differently in terms of identity and value.

Let's understand with examples.

## **1. Primitive state: React compares values**

```
const [count, setCount] = useState(0);

<button onClick={() => setCount((prev) => prev + 1)}>
  {count}
</button>
```

Suppose you click the button:

| Before      | After       |
| ----------- | ----------- |
| `count = 0` | `count = 1` |

React compares the previous state and the new state using `Object.is()`.

```
Object.is(0, 1); // false
```

Because the values are different, React schedules a re-render.

**What if you do this instead?**

```
setCount(0);
```

If the current count is already `0`:

```
Object.is(0, 0); // true
```

React can skip the re-render because the state hasn't changed.

## **2. Object state: React compares references**

Consider this example:

```
const [user, setUser] = useState({
  name: "Sainath",
  age: 25,
});

const handleClick = () => {
  user.age = 26;
  setUser(user);
};
```

Here is what happens:

1. `user.age = 26` modifies the existing object.
2. `setUser(user)` passes the same object reference back to React.
3. React compares the previous state and new state.

```
Object.is(previousUser, newUser); // true
```

Because both refer to the same object, React can skip the re-render.

Even though the object's contents changed, its reference didn't change.

## **3. Correct way to update an object**

```
const handleClick = () => {
  setUser((prev) => ({
    ...prev,
    age: 26,
  }));
};
```

Now you're creating a new object.

```
Object.is(previousUser, newUser); // false
```

React sees a different reference and schedules a re-render.

## **4. Compare all three cases**

| State update                      | Same value/reference? | Re-render? |
| --------------------------------- | --------------------- | ---------- |
| `setCount(1)` when count is `0`   | No                    | Yes        |
| `setCount(0)` when count is `0`   | Yes                   | Can skip   |
| `setUser(user)` with same object  | Yes                   | Can skip   |
| `setUser({...user})`              | No                    | Yes        |
| `setItems(items)` with same array | Yes                   | Can skip   |
| `setItems([...items])`            | No                    | Yes        |

## **5. Remember this important rule**

**Primitive values**

`0` → `1`

Different values

React schedules re-render

**Objects and arrays**

Same object → modify property

Same reference

React can skip re-render

Create a new object/array

Different reference

React schedules re-render

**The actual rule is:** React compares the previous state with the new state using `Object.is()`.

- For primitives, it compares their values.
- For objects and arrays, it compares their references.

One small nuance: React may sometimes invoke a component before deciding to skip rendering its children, so think of this rule as React being able to bail out of an unnecessary re-render, not an absolute guarantee about whether the component function is ever called.