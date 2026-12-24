import React, { useContext, useState } from 'react'
import AuthLayout from '../components/Layouts/AuthLayout'
import FormSignIn from '../components/Fragments/FormSignIn'
import { loginService } from '../services/authService'
import { AuthContext } from '../context/authContext.jsx'
import AppSnackbar from '../components/Elements/AppSnackbar.jsx'

function SignIn() {
  const { login } = useContext(AuthContext);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleLogin = async (email, password) => {
    try {
      const { refreshToken } = await loginService(email, password);

      setSnackbar({ open: true, message: "Login succeeded", severity: "success" });
      await new Promise((resolve) => setTimeout(resolve, 500));

      login(refreshToken);
    } catch (err) {
      setSnackbar({ open: true, message: err.msg, severity: "error" });
    }
  };

  return (
    <AuthLayout>
      <FormSignIn onSubmit={handleLogin} />
      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      />
    </AuthLayout>
  )
}

export default SignIn