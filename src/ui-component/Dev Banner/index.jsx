import { Alert, AlertTitle } from "@mui/material";

const DevBanner = () => {
  return (
    <Alert
      severity="warning"
      variant="filled"
      sx={{
        borderRadius: 4,
        position: "sticky",
        top: 0,
        zIndex: 13, // stays above content
      }}
    >
      <AlertTitle>🚧 Development Mode</AlertTitle>
      The Course feature is still under development. Errors may occur and some things might not work properly.
    </Alert>
  );
};

export default DevBanner;
