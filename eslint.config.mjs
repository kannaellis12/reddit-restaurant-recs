import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  {
    // These effects deliberately read browser-only state (screen size,
    // saved filters) after the page loads, so report them as warnings.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
];

export default eslintConfig;
