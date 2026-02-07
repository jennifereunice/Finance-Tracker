import { Auth } from "./Auth"
import { Dashboard } from "./Dashboard"

export const Main=()=>{
    return <>
    <div className="auth">
    <Auth/>
    </div>
    
    <Dashboard/>
    
    
    </>
}