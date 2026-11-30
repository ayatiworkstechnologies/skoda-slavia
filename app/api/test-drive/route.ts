import { NextResponse } from 'next/server';

const testDriveEndpoint =
  'https://api.ayatiworks.com/api/v1/public/skoda-slavia/skoda_slavia_-_book_a_test_drive/records';
const apiKey = 'cdf76e34f15e682a275ff49b5b4313fc209a3df302d2308b62547d381d8b4a3d';

export async function POST(request: Request) {
  try {
    const form = await request.json() as Record<string, unknown>;
    const payload = {
      full_name: form.name,
      city: form.city,
      dealer: form.dealer,
      email_address: form.email,
      mobile_number: form.phone,
      preferred_date: form.date,
      preferred_time_slot: form.timeSlot,
      marketing_consent: form.offers,
    };
    const response = await fetch(testDriveEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey,
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const result = await response.json().catch(() => ({
      message: 'The test-drive service returned an invalid response.',
    })) as {
      message?: string;
      error?: string;
      details?: { fields?: Array<{ field?: string; message?: string }> };
    };

    const validationField = result.details?.fields?.[0];
    if (!response.ok && validationField) {
      result.message = `${validationField.field ?? 'Request'}: ${validationField.message ?? 'Validation failed'}`;
    }

    return NextResponse.json(result, { status: response.status });
  } catch (error) {
    console.error('Test-drive API request failed:', error);
    return NextResponse.json(
      { message: 'Unable to submit your request. Please try again.' },
      { status: 500 },
    );
  }
}
