import { useNavigate} from "react-router-dom";
import {Button} from "./ui/button";

export function NotFound(){
    const navigate=useNavigate();

    return(
       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-emerald-500 mb-4">404</h1>
        <h2 className="text-2xl font-medium text-gray-900 mb-2">Page not found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button onClick={() => navigate("/")} variant="outline"> Go Home</Button>
          <Button
            onClick={() => navigate("/app")}
            className="bg-emerald-500 hover:bg-emerald-600">
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
    );
}