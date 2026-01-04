import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { existsSync } from 'fs';
import { join } from 'path';
import { writeFile, readFile } from 'fs/promises';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    
    // Get document info
    const document = await prisma.document.findUnique({
      where: { id }
    });

    if (!document) {
      return NextResponse.json(
        { error: 'Document not found' },
        { status: 404 }
      );
    }

    // Increment download count
    await prisma.document.update({
      where: { id },
      data: {
        downloadCount: { increment: 1 }
      }
    });

    // Check if file exists
    const filePath = join(process.cwd(), 'public', document.filePath);
    if (!existsSync(filePath)) {
      return NextResponse.json(
        { error: 'File not found' },
        { status: 404 }
      );
    }

    // Read file
    const fileBuffer = await readFile(filePath);
    
    // Create response with file
    const response = new NextResponse(fileBuffer);
    response.headers.set('Content-Type', document.fileType);
    response.headers.set('Content-Disposition', `attachment; filename="${document.fileName}"`);
    
    return response;
  } catch (error) {
    console.error('Error downloading document:', error);
    return NextResponse.json(
      { error: 'Failed to download document' },
      { status: 500 }
    );
  }
}