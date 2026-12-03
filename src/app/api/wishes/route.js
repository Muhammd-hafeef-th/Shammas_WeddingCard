import { NextResponse } from 'next/server';
import { getWishes, createWish, deleteWish } from '@/lib/storage';
import { isAdminRequest } from '@/lib/adminAuth';

export async function GET() {
  try {
    const wishes = await getWishes();
    return NextResponse.json(wishes, { status: 200 });
  } catch (error) {
    console.error('Wishes GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch wishes.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { guestName, message } = body || {};

    if (!guestName || !message) {
      return NextResponse.json({ error: 'Name and message are required.' }, { status: 400 });
    }

    const wish = await createWish({
      guestName: guestName.trim(),
      message: message.trim(),
    });
    return NextResponse.json({ message: 'Wish submitted!', wish }, { status: 201 });
  } catch (error) {
    console.error('Wishes POST error:', error);
    return NextResponse.json({ error: 'Operation failed.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Wish ID is required.' }, { status: 400 });
    }

    const deleted = await deleteWish(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Wish not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Wish deleted successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Wishes DELETE error:', error);
    return NextResponse.json({ error: 'Operation failed.' }, { status: 500 });
  }
}
