import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function getMessages() {
  // TODO: Query the database and return the last 30 messages ordered by created_at descending
  // Hint: SELECT id, created_at, name, text FROM messages ORDER BY created_at DESC LIMIT 30
  throw new Error('Not implemented');
}

async function addMessage(name: string, text: string) {
  // TODO: Insert a new message into the database with the current timestamp, name, and text
  // Hint: INSERT INTO messages (created_at, name, text) VALUES (${new Date()}, ${name}, ${text})
  throw new Error('Not implemented');
}

export async function GET() {
  try {
    return Response.json(await getMessages());
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    await addMessage(body.name, body.text);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
