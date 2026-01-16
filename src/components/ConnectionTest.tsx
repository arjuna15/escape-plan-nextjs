"use client";

import React, { useState, useEffect } from 'react';
import axiosClient from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function ConnectionTest() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState<string>('');
    const [csrfStatus, setCsrfStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const fetchCsrf = async () => {
        setCsrfStatus('loading');
        try {
            // Sanctum requires hitting this route first to set the XSRF-TOKEN cookie
            await axiosClient.get('/sanctum/csrf-cookie');
            setCsrfStatus('success');
            setMessage('CSRF Cookie set. You can now make API requests.');
        } catch (error: any) {
            setCsrfStatus('error');
            setMessage(`CSRF Error: ${error.message}`);
            console.error(error);
        }
    };

    const testConnection = async () => {
        setStatus('loading');
        try {
            // Assuming your Laravel route is defined as Route::get('/test-connection', ...) in api.php
            const response = await axiosClient.get('/api/test-connection');
            
            if (response.status === 200) {
                setStatus('success');
                setMessage(JSON.stringify(response.data, null, 2));
            }
        } catch (error: any) {
            setStatus('error');
            setMessage(error.response?.data?.message || error.message);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto mt-10">
            <CardHeader>
                <CardTitle>API Connection Test</CardTitle>
                <CardDescription>Laravel 12 (Sanctum) + Next.js 15</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                
                <div className="flex items-center justify-between p-3 border rounded-md bg-muted/50">
                    <span className="text-sm font-medium">1. Initialize CSRF</span>
                    <div className="flex items-center gap-2">
                         {csrfStatus === 'success' && <Badge variant="default" className="bg-green-600">Active</Badge>}
                         {csrfStatus === 'error' && <Badge variant="destructive">Failed</Badge>}
                         <Button size="sm" variant="outline" onClick={fetchCsrf} disabled={csrfStatus === 'loading'}>
                            {csrfStatus === 'loading' ? 'Fetching...' : 'Fetch CSRF'}
                        </Button>
                    </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-md bg-muted/50">
                    <span className="text-sm font-medium">2. Test API Route</span>
                    <Button size="sm" onClick={testConnection} disabled={status === 'loading'}>
                        {status === 'loading' ? 'Connecting...' : 'Test /api/test-connection'}
                    </Button>
                </div>

                <div className="p-4 rounded-md bg-slate-950 text-slate-50 font-mono text-xs overflow-auto min-h-[100px]">
                    {status === 'idle' && csrfStatus === 'idle' && <span className="text-slate-500">Waiting for action...</span>}
                    {message && <pre>{message}</pre>}
                    {status === 'success' && <div className="mt-2 text-green-400 font-bold">✅ Connected</div>}
                    {status === 'error' && <div className="mt-2 text-red-400 font-bold">❌ Error</div>}
                </div>
            </CardContent>
        </Card>
    );
}
