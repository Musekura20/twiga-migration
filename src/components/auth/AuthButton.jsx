import { useDispatch, useSelector } from "react-redux";
import { loggedIn, loggedOut } from "../../features/auth/authSlice";

function AuthButton() {
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  function handleClick() {
    if (isLoggedIn) {
      dispatch(loggedOut());
    } else {
      dispatch(loggedIn());
    }
  }

  return (
    <button onClick={handleClick}>
      {isLoggedIn ? "Log out" : "Log in"}
    </button>
  );
}

export default AuthButton;