import $Main from "./Main.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Main({ children }) {
  return <$Main id="content" tabIndex={-1}>{children}</$Main>;
}