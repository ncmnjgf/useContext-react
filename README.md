
# React useContext Hook

## 📌 Why useContext?
- Avoids **prop drilling** (passing props through many levels).
- Lets components access **shared state** directly from a **Provider**.
- Great for **theme, auth, language, feature flags**.

## ⚙️ How it works
1. **Create Context**
   ```js
   const ThemeContext = React.createContext();
Provide Value

jsx
Copy code
<ThemeContext.Provider value={value}>
  <App />
</ThemeContext.Provider>
Consume Context

js
Copy code
const theme = useContext(ThemeContext);
✅ Example
jsx
Copy code
import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme(t => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function Button() {
  const { theme, toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>Current: {theme}</button>;
}
🚀 Best Practices
Use useMemo to prevent unnecessary re-renders.

For complex state, pair with useReducer.

Don’t put frequently changing values (like input text) in context.

Split into multiple contexts (e.g., AuthContext, ThemeContext) instead of one big one.

