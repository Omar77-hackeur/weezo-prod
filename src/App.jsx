import React from 'react';
import Home from './pages/Home';
import ToastProvider from './hooks/toast-provider';
import './App.css';

export default function App() {
	return (
		<ToastProvider>
			<Home />
		</ToastProvider>
	);
}
