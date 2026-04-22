import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../../features/auth/context/AuthContext";

const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      {children}
      <Toaster
        position="top-center"
        gutter={10}
        containerStyle={{ top: 20 }}
        toastOptions={{
          duration: 2000,
          style: {
            borderRadius: "10px",
            background: "#1e293b",
            color: "#f1f5f9",
            fontSize: "13.5px",
            fontWeight: "500",
            padding: "10px 14px",
          },
          success: {
            duration: 2000,
            iconTheme: {
              primary: "#16a34a",
              secondary: "#f0fdf4",
            },
          },
          error: {
            duration: 3000,
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
    </AuthProvider>
  );
};

export default AppProvider;
