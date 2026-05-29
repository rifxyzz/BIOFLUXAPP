import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter required' }, { status: 400 });
  }

  try {
    // Query ClinicalTrials.gov API v2
    const ctUrl = `https://clinicaltrials.gov/api/v2/studies?query.term=${encodeURIComponent(query)}&pageSize=1`;
    const response = await fetch(ctUrl);
    const data = await response.json();

    if (data.studies && data.studies.length > 0) {
      const study = data.studies[0];
      const protocolSection = study.protocolSection;
      const statusModule = protocolSection?.statusModule;
      const identificationModule = protocolSection?.identificationModule;

      const overallStatus = statusModule?.overallStatus || 'UNKNOWN';
      const phase = protocolSection?.designModule?.phases?.[0] || 'N/A';
      const studyTitle = identificationModule?.briefTitle || query;

      // Check if status triggers fund release
      const triggerStatuses = ['COMPLETED', 'AVAILABLE'];
      const shouldTrigger = triggerStatuses.includes(overallStatus);

      return NextResponse.json({
        status: {
          study: studyTitle,
          status: overallStatus,
          phase: phase,
          trigger: shouldTrigger,
        },
      });
    } else {
      // No results found - return mock data
      return NextResponse.json({
        status: {
          study: query,
          status: 'RECRUITING',
          phase: 'Phase 2',
          trigger: false,
        },
      });
    }
  } catch (error) {
    console.error('ClinicalTrials.gov API error:', error);

    // Fallback mock data
    return NextResponse.json({
      status: {
        study: query,
        status: 'ACTIVE_NOT_RECRUITING',
        phase: 'Phase 3',
        trigger: false,
      },
    });
  }
}
