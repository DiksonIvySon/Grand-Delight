import React from 'react';
import Nav from '../Components/nav';
import Header from '../Components/pageHeader';
import Footer from '../Components/footer';
import { LoginForm } from './bookingPage';
import usePageTitle from '../hooks/usePageTitle';
import loginBg from '../images/wineLibrary.jpg';

function Login() {
  usePageTitle('Login');
  return (
    <section className='body'>
      <nav className='nav'>
        <Nav />
      </nav>
      <Header
        backgroundImage={loginBg}
        title="Welcome Back"
        subtitle="Sign in to manage your reservations"
      />
      <main>
        <div className="header-heading">
          <h1>Login</h1>
        </div>
        <LoginForm />
      </main>
      <Footer />
    </section>
  );
}

export default Login;
