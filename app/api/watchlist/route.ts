import { NextResponse } from 'next/server'

// Simple watchlist storage (in production, use a database)
let watchlist: string[] = ['bitcoin', 'ethereum', 'solana', 'chainlink']

export async function GET() {
  return NextResponse.json({
    success: true,
    data: watchlist,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { symbol } = body
    
    if (symbol && !watchlist.includes(symbol.toLowerCase())) {
      watchlist.push(symbol.toLowerCase())
    }
    
    return NextResponse.json({
      success: true,
      data: watchlist,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to add to watchlist' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')
    
    if (symbol) {
      watchlist = watchlist.filter((s) => s !== symbol.toLowerCase())
    }
    
    return NextResponse.json({
      success: true,
      data: watchlist,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to remove from watchlist' },
      { status: 500 }
    )
  }
}
