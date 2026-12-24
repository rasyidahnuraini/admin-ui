import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

function AppSnackbar({
  open,
  message,
  severity = "success",
  onClose,
  anchorOrigin = { vertical: "bottom", horizontal: "left" },
}) {
  return (
    <Snackbar open={open} autoHideDuration={4000} onClose={onClose} anchorOrigin={anchorOrigin}>
      <MuiAlert elevation={6} variant="filled" severity={severity} onClose={onClose}>
        {message}
      </MuiAlert>
    </Snackbar>
  );
}

export default AppSnackbar;