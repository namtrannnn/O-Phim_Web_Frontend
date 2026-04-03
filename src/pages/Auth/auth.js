import { useState } from 'react';
import LoginModal from './Signin';
import RegisterModal from './Signup';

function AuthModalManager({ showLogin, setShowLogin }) {
    const [showRegister, setShowRegister] = useState(false);

    return (
        <>
            <LoginModal
                show={showLogin}
                onClose={() => setShowLogin(false)}
                onSwitchToRegister={() => {
                    setShowLogin(false);
                    setShowRegister(true);
                }}
            />

            <RegisterModal
                show={showRegister}
                onClose={() => setShowRegister(false)}
                onSwitchToLogin={() => {
                    setShowRegister(false);
                    setShowLogin(true);
                }}
            />
        </>
    );
}

export default AuthModalManager;
