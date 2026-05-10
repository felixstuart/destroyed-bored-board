'use client'

import { lexend } from '@/app/ui/fonts';
import { useEffect, useState } from 'react';
import {
  uniqueNamesGenerator,
  adjectives,
  colors,
  animals,
} from "unique-names-generator";

const randomName = "anonymous";
// TODO: Generate a random name using uniqueNamesGenerator({ dictionaries: [adjectives, colors, animals], separator: '-', style: 'lowerCase' })

export type Message = {
  name: string;
  text: string
}

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState(randomName);
  const [text, setText] = useState("Hello, world");

  function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    // TODO: Prevent default form submission with e.preventDefault()
    // TODO: POST to '/query' with headers {'Content-Type': 'application/json'} and body JSON.stringify({ name, text })
    // TODO: After the POST resolves, GET '/query', parse the JSON response, and call setMessages(data)
  }

  useEffect(() => {
    // TODO: Fetch GET '/query', parse the JSON response, and call setMessages(data) to load messages when the page loads
  }, []);

  return (
    <main className={`${lexend.className} m-8 flex flex-col gap-4`}>
      <div>
        {/* TODO: Map over the messages array. For each message:
            - Pick a random x position: Math.random() * (window.innerWidth - 200)
            - Pick a random y position: Math.random() * (window.innerHeight - 200)
            - Pick a random pastel color class from: bg-red-100, bg-orange-100, bg-yellow-100, bg-green-100, bg-blue-100, bg-purple-100, bg-pink-100
            - Render a <div> with className="absolute p-1 w-fit {color}" and style={{ left: x, top: y }}
            - Display: {message.name} says "{message.text}"
        */}
      </div>

      <div className='flex flex-col gap-4 bg-pink-100 p-10 fixed bottom-0 w-1/3 right-0'>
        <form onSubmit={sendMessage} className='w-full h-full flex flex-col gap-4 p-4 bg-cyan-100'>
          {/* TODO: Add a text input for name with onChange={(e) => setName(e.target.value)}, placeholder "Name:", className="w-full border p-3 placeholder-white text-white bg-purple-700" */}
          {/* TODO: Add a text input for message with onChange={(e) => setText(e.target.value)}, placeholder "Message:", className="w-full border p-3 placeholder-white text-white bg-blue-700" */}
          <button type="submit" className='hover:opacity-60 w-full bg-white p-2 '>Submit</button>
        </form>
        <div className='bg-green-100 p-3'>
          Press <span className='bg-blue-700 p-1 text-white'>ENTER</span> to send (defaults to the default msg).
        </div>
      </div>
    </main>
  );
}
