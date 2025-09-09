"use client"
import {useState} from 'react';
import { TheHeader } from '@/ui/components/TheHeader/TheHeader'
import { BaseAlert } from '@/ui/components/BaseAlert'

export default function Home() {

    const [counter, setCounter] = useState(0);

    function decrementCounter(): void {
        setCounter(prevCounter => prevCounter - 1);
    }

    function incrementCounter(): void {
        setCounter(prevCounter => prevCounter + 1);
    }

    return (
        <div>
            <TheHeader />
            <main className="flex justify-center items-center min-h-screen">
                <div className="bg-white text-gray-900 p-5 rounded-xl max-w-xl">
                    {counter < 0 && <BaseAlert text="It's negative!" />}
                    <div>{counter}</div>
                    <div className="flex gap-2">
                        <button className="block bg-gray-200 p-2 rounded-md" onClick={incrementCounter}>increment
                        </button>
                        <button className="block bg-gray-200 p-2 rounded-md" onClick={decrementCounter}>decrement
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
