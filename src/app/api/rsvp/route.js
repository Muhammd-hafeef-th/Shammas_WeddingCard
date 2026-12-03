import { NextResponse } from 'next/server';
import { getRsvps, createRsvp, deleteRsvp } from '@/lib/storage';
import { isAdminRequest } from '@/lib/adminAuth';

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const rsvps = await getRsvps();
    return NextResponse.json(rsvps, { status: 200 });
  } catch (error) {
    console.error('RSVP GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch RSVPs.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { guestName, attendance, guestCount } = body || {};

    if (!guestName || !attendance) {
      return NextResponse.json({ error: 'Name and attendance are required.' }, { status: 400 });
    }

    const rsvp = await createRsvp({
      guestName: guestName.trim(),
      attendance,
      guestCount: attendance === 'yes' ? guestCount || 1 : 0,
    });

    return NextResponse.json({ message: 'RSVP submitted successfully!', rsvp }, { status: 201 });
  } catch (error) {
    console.error('RSVP POST error:', error);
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
      return NextResponse.json({ error: 'RSVP ID is required.' }, { status: 400 });
    }

    const deleted = await deleteRsvp(id);
    if (!deleted) {
      return NextResponse.json({ error: 'RSVP not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'RSVP deleted successfully!' }, { status: 200 });
  } catch (error) {
    console.error('RSVP DELETE error:', error);
    return NextResponse.json({ error: 'Operation failed.' }, { status: 500 });
  }
}
