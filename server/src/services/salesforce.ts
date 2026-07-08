import jsforce from 'jsforce';

let conn: jsforce.Connection | null = null;

export async function getSalesforceConnection(): Promise<jsforce.Connection> {
  if (conn) return conn;

  conn = new jsforce.Connection({
    loginUrl: process.env.SF_LOGIN_URL || 'https://login.salesforce.com'
  });

  await conn.login(
    process.env.SF_USERNAME!,
    process.env.SF_PASSWORD! + (process.env.SF_SECURITY_TOKEN || '')
  );

  console.log('✅ Connected to Salesforce');
  return conn;
}

// Sync recruiter to Salesforce as Account
export async function syncRecruiterToSF(recruiter: any) {
  try {
    const sf = await getSalesforceConnection();
    const result = await sf.sobject('Account').create({
      Name: recruiter.company,
      Phone: recruiter.phone,
      Website: recruiter.website,
      Description: `Recruiter: ${recruiter.name}\n${recruiter.notes || ''}`,
      Type: 'Recruitment Agency',
      BillingStreet: recruiter.address
    });
    return result;
  } catch (err) {
    console.warn('SF sync skipped (not configured):', (err as Error).message);
    return null;
  }
}

// Sync application to Salesforce as Opportunity
export async function syncApplicationToSF(app: any) {
  try {
    const sf = await getSalesforceConnection();
    const result = await sf.sobject('Opportunity').create({
      Name: `${app.job_title} @ ${app.company}`,
      StageName: mapStatusToStage(app.status),
      CloseDate: app.interview_date || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      Description: app.description,
      Amount: parseSalary(app.salary_range)
    });
    return result;
  } catch (err) {
    console.warn('SF sync skipped:', (err as Error).message);
    return null;
  }
}

// Get pipeline stats from Salesforce
export async function getSFPipelineStats() {
  try {
    const sf = await getSalesforceConnection();
    const result = await sf.query(
      "SELECT StageName, COUNT(Id) cnt FROM Opportunity WHERE Type = 'Job Application' GROUP BY StageName"
    );
    return result.records;
  } catch {
    return null;
  }
}

function mapStatusToStage(status: string): string {
  const map: Record<string, string> = {
    applied: 'Prospecting',
    screening: 'Qualification',
    interview: 'Needs Analysis',
    technical: 'Proposal/Price Quote',
    offer: 'Negotiation/Review',
    accepted: 'Closed Won',
    rejected: 'Closed Lost'
  };
  return map[status] || 'Prospecting';
}

function parseSalary(range?: string): number | undefined {
  if (!range) return undefined;
  const nums = range.match(/\d+/g);
  if (nums && nums.length >= 2) return (parseInt(nums[0]) + parseInt(nums[1])) / 2 * 1000;
  if (nums) return parseInt(nums[0]) * 1000;
  return undefined;
}
