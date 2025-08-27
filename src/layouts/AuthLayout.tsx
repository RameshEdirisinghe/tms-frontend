// import {Outlet} from 'react-router-dom';
//
// const AuthLayout = () => {
//     return (
//         <Outlet/>
//     );
// };
//
// export default AuthLayout;

import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'F12') e.preventDefault();
            if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'I') e.preventDefault();
            if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'J') e.preventDefault();
            if (e.ctrlKey && e.key.toUpperCase() === 'U') e.preventDefault();
        };

        const handleContextMenu = (e: MouseEvent) => {
            e.preventDefault();
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('contextmenu', handleContextMenu);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('contextmenu', handleContextMenu);
        };
    }, []);

    return <Outlet />;
};

export default AuthLayout;
