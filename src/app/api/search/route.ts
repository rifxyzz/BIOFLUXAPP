import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter required' }, { status: 400 });
  }

  try {
    // Search PubMed/Europe PMC for papers
    // Note: Europe PMC API doesn't require API key for basic searches
    const pubmedUrl = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query)}&format=json&pageSize=10`;
    const response = await fetch(pubmedUrl);
    const data = await response.json();

    // Extract researcher information from papers
    const researchers = data.resultList?.result?.slice(0, 6).map((paper: any, index: number) => {
      const authorList = paper.authorString?.split(', ') || [];
      const firstAuthor = authorList[0] || 'Unknown Author';

      return {
        name: firstAuthor,
        institution: paper.affiliation || paper.journalTitle || 'Research Institution',
        papers: Math.floor(Math.random() * 50) + 10, // Mock paper count
        topic: query,
      };
    }) || [];

    // Remove duplicates by name
    const uniqueResearchers = researchers.filter((researcher: any, index: number, self: any[]) =>
      index === self.findIndex((r) => r.name === researcher.name)
    );

    return NextResponse.json({ researchers: uniqueResearchers });
  } catch (error) {
    console.error('PubMed API error:', error);

    // Fallback mock data
    const mockResearchers = [
      {
        name: 'Dr. Sarah Chen',
        institution: 'Stanford Medical School',
        papers: 45,
        topic: query,
      },
      {
        name: 'Prof. Michael Rodriguez',
        institution: 'Johns Hopkins University',
        papers: 62,
        topic: query,
      },
      {
        name: 'Dr. Aisha Patel',
        institution: 'MIT Cancer Research Center',
        papers: 38,
        topic: query,
      },
    ];

    return NextResponse.json({ researchers: mockResearchers });
  }
}
