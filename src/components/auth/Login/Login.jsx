import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { FaEnvelope, FaSpinner, FaShieldAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';

import { requestPin, loginWithPin } from '../../../store/slices/authSlice';
import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';
import Card from '../../common/Card/Card';
import styles from './Login.module.css';

// Remove image imports - use fallback instead
// import loginBg from '../../../assets/images/login-bg.jpg';
// import logo from '../../../assets/images/logo.svg';
// import mfaIcon from '../../../assets/images/mfa-icon.svg';

const loginSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, pinRequested, pinExpiry } = useSelector((state) => state.auth);
  const [step, setStep] = useState('email');
  const [userId, setUserId] = useState(null);
  const [pin, setPin] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmitEmail = async (data) => {
    try {
      // For demo, we'll simulate getting user ID
      const demoUserId = 'bb1f3f01-ce4d-4523-aa1a-4c2187601123';
      const result = await dispatch(requestPin(demoUserId)).unwrap();
      setUserId(result.user_id);
      setStep('pin');
      toast.success('PIN sent to your device!');
    } catch (error) {
      toast.error(error.message || 'Failed to send PIN');
    }
  };

  const handlePinSubmit = async (e) => {
    e.preventDefault();
    if (!pin || pin.length !== 6) {
      toast.error('Please enter a 6-digit PIN');
      return;
    }

    try {
      const result = await dispatch(loginWithPin({ userId, pin })).unwrap();
      if (result.success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error(result.message || 'Invalid PIN');
      }
    } catch (error) {
      toast.error(error.message || 'Login failed');
    }
  };

  return (
    <div className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={styles.wrapper}
      >
        <Card className={styles.card}>
          <div className={styles.header}>
            <div className={styles.logoContainer}>
              <FaShieldAlt className={styles.logoIcon} />
              <span className={styles.logoText}>MFA System</span>
            </div>
            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>Secure your account with multi-factor authentication</p>
          </div>

          {step === 'email' && (
            <form onSubmit={handleSubmit(onSubmitEmail)} className={styles.form}>
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                register={register}
                error={errors.email?.message}
                leftIcon={<FaEnvelope />}
                required
              />

              <Button
                type="submit"
                fullWidth
                disabled={isLoading}
                className={styles.submitButton}
              >
                {isLoading ? <FaSpinner className={styles.spinner} /> : 'Continue'}
              </Button>

              <div className={styles.footer}>
                <p>
                  Don't have an account?{' '}
                  <a href="/register" className={styles.link}>
                    Sign up
                  </a>
                </p>
              </div>
            </form>
          )}

          {step === 'pin' && (
            <form onSubmit={handlePinSubmit} className={styles.form}>
              <div className={styles.pinInstructions}>
                <p>We've sent a 6-digit PIN to your registered device.</p>
                <p className={styles.expiry}>
                  Expires in: <span>{pinExpiry || 300}s</span>
                </p>
              </div>

              <div className={styles.pinInputGroup}>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                  className={styles.pinInput}
                  autoFocus
                />
                <div className={styles.pinDots}>
                  {[...Array(6)].map((_, i) => (
                    <span
                      key={i}
                      className={`${styles.pinDot} ${pin[i] ? styles.filled : ''}`}
                    />
                  ))}
                </div>
              </div>

              <div className={styles.pinActions}>
                <Button
                  type="submit"
                  fullWidth
                  disabled={isLoading || pin.length !== 6}
                >
                  {isLoading ? <FaSpinner className={styles.spinner} /> : 'Verify PIN'}
                </Button>

                <button
                  type="button"
                  onClick={() => dispatch(requestPin(userId))}
                  className={styles.resendButton}
                >
                  Resend PIN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep('email')}
                className={styles.backButton}
              >
                ← Back to email
              </button>
            </form>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;