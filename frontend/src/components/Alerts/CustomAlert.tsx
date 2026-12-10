import { ReactNode } from "react";
import Alert from "@mui/material/Alert";
import { AlertColor } from "@mui/material/Alert";

interface CustomAlertProps {
    severity: AlertColor;
    message: ReactNode;
}

const CustomAlert = ({ severity, message }: CustomAlertProps) => {
    return (
        <div className="w-full max-w-[1160px] mx-auto mt-5 px-4 sm:px-6 lg:px-8">
            <Alert severity={severity} sx={{ alignItems: "center" }}>
                {message}
            </Alert>
        </div>
    );
};

export default CustomAlert;
