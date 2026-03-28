// Cloudflare Workers API for SAGMA x eduSYMS Proposal
// Mock API endpoints for demonstration purposes

import { overviewData, featuresData, timelineData, pricingData, demoData, userJourneys } from '../src/data/mockData.js';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Handle CORS preflight requests
function handleOptions(request) {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

// Main request handler
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return handleOptions(request);
    }

    try {
      // Route the request
      let response;

      switch (path) {
        case '/api/overview':
          response = await handleOverview(request);
          break;
        case '/api/features':
          response = await handleFeatures(request);
          break;
        case '/api/timeline':
          response = await handleTimeline(request);
          break;
        case '/api/pricing':
          response = await handlePricing(request);
          break;
        case '/api/demo/learner':
          response = await handleLearnerDemo(request);
          break;
        case '/api/demo/admin':
          response = await handleAdminDemo(request);
          break;
        case '/api/demo/mathu':
          response = await handleMathUDemo(request);
          break;
        case '/api/user-journeys':
          response = await handleUserJourneys(request);
          break;
        case '/api/contact':
          response = await handleContact(request);
          break;
        case '/api/booking':
          response = await handleBooking(request);
          break;
        case '/api/contract/send-email':
          response = await handleContractEmail(request);
          break;
        case '/api/contract/send-whatsapp':
          response = await handleContractWhatsApp(request);
          break;
        case '/api/contract/execution-notification':
          response = await handleContractExecutionNotification(request);
          break;
        case '/api/contract/status':
          response = await handleContractStatus(request);
          break;
        default:
          response = createErrorResponse('Endpoint not found', 404);
      }

      return response;
    } catch (error) {
      console.error('API Error:', error);
      return new Response(JSON.stringify({ error: 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }
  },
};

// API Handlers
async function handleOverview(request) {
  return new Response(JSON.stringify(overviewData), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleFeatures(request) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return new Response(JSON.stringify(featuresData), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleTimeline(request) {
  return new Response(JSON.stringify(timelineData), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handlePricing(request) {
  return new Response(JSON.stringify(pricingData), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleLearnerDemo(request) {
  return new Response(JSON.stringify(demoData.learner), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleAdminDemo(request) {
  return new Response(JSON.stringify(demoData.admin), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleMathUDemo(request) {
  return new Response(JSON.stringify(demoData.mathu), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleUserJourneys(request) {
  return new Response(JSON.stringify(userJourneys), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleContact(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  const formData = await request.json();
  
  // Validate required fields
  if (!formData.name || !formData.email || !formData.message) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Simulate processing
  await new Promise(resolve => setTimeout(resolve, 1000));

  const response = {
    success: true,
    message: 'Thank you for your inquiry. We will contact you within 24 hours.',
    reference: 'SAGMA-2024-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  };

  // In a real implementation, you would:
  // 1. Store the contact request in a database
  // 2. Send an email notification
  // 3. Integrate with a CRM system
  // 4. Send confirmation email to the user

  return new Response(JSON.stringify(response), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleBooking(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  const bookingData = await request.json();
  
  // Validate required fields
  if (!bookingData.name || !bookingData.email || !bookingData.date) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Simulate processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  const response = {
    success: true,
    message: 'Your strategy session has been booked successfully.',
    meetingId: 'meet-' + Math.random().toString(36).substr(2, 9),
    calendarLink: 'https://calendar.edusyms.com/meet/' + Math.random().toString(36).substr(2, 9),
    scheduledTime: bookingData.date
  };

  // In a real implementation, you would:
  // 1. Check availability for the requested time
  // 2. Create a calendar event
  // 3. Send calendar invitation
  // 4. Send confirmation email
  // 5. Update your booking system

  return new Response(JSON.stringify(response), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function handleApproval(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  const approvalData = await request.json();
  
  // Validate required fields
  if (!approvalData.approver_name || !approvalData.approver_email || !approvalData.approver_role) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  // Simulate processing
  await new Promise(resolve => setTimeout(resolve, 2000));

  const response = {
    success: true,
    message: 'Proposal approval submitted successfully.',
    approvalId: 'approval-' + Math.random().toString(36).substr(2, 9),
    nextSteps: [
      'Project team will contact you within 48 hours',
      'Detailed project plan will be prepared',
      'Kick-off meeting will be scheduled',
      'Technical requirements will be assessed'
    ],
    estimatedTimeline: '6-8 months for full implementation',
    contactPerson: 'John Smith - Project Director',
    contactEmail: 'john.smith@edusyms.com'
  };

  // In a real implementation, you would:
  // 1. Store the approval in a secure database
  // 2. Send notifications to stakeholders
  // 3. Create a project in your project management system
  // 4. Generate a formal approval document
  // 5. Schedule follow-up meetings

  return new Response(JSON.stringify(response), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

// Utility function to create JSON responses
function createJsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

// Utility function to create error responses
function createErrorResponse(message, status = 400) {
  return createJsonResponse({ error: message }, status);
}

// Utility function to validate email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Utility function to generate unique IDs
function generateId(prefix = '') {
  return prefix + Math.random().toString(36).substr(2, 9);
}

// Contract API Handlers
async function handleContractEmail(request) {
  try {
    const formData = await request.formData();
    const to = formData.get('to');
    const subject = formData.get('subject');
    const message = formData.get('message');
    const contractId = formData.get('contractId');
    const pdfFile = formData.get('pdf');

    if (!to || !subject) {
      return createErrorResponse('Missing required fields: to, subject');
    }

    if (!isValidEmail(to)) {
      return createErrorResponse('Invalid email address');
    }

    // In a real implementation, you would:
    // 1. Use an email service like SendGrid, Mailgun, or AWS SES
    // 2. Store the email in a database for audit trail
    // 3. Add tracking and delivery confirmation
    
    // Mock email sending response
    const emailResponse = {
      id: generateId('email_'),
      to: to,
      subject: subject,
      contractId: contractId,
      sent: true,
      timestamp: new Date().toISOString(),
      messageId: 'msg_' + generateId()
    };

    console.log('Email sent:', emailResponse);

    return createJsonResponse({
      success: true,
      message: 'Email sent successfully',
      data: emailResponse
    });

  } catch (error) {
    console.error('Contract email error:', error);
    return createErrorResponse('Failed to send email: ' + error.message);
  }
}

async function handleContractWhatsApp(request) {
  try {
    const { to, message, contractId, contractUrl } = await request.json();

    if (!to || !message) {
      return createErrorResponse('Missing required fields: to, message');
    }

    // Validate phone number
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(to) || to.replace(/\D/g, '').length < 10) {
      return createErrorResponse('Invalid phone number');
    }

    // In a real implementation, you would:
    // 1. Use WhatsApp Business API
    // 2. Store message in database for audit trail
    // 3. Handle media uploads (PDF files)
    // 4. Add delivery tracking

    // Mock WhatsApp sending response
    const whatsappResponse = {
      id: generateId('wa_'),
      to: to,
      message: message,
      contractId: contractId,
      contractUrl: contractUrl,
      sent: true,
      timestamp: new Date().toISOString(),
      messageId: 'wa_' + generateId()
    };

    console.log('WhatsApp sent:', whatsappResponse);

    return createJsonResponse({
      success: true,
      message: 'WhatsApp message sent successfully',
      data: whatsappResponse
    });

  } catch (error) {
    console.error('Contract WhatsApp error:', error);
    return createErrorResponse('Failed to send WhatsApp: ' + error.message);
  }
}

async function handleContractExecutionNotification(request) {
  try {
    const { contractId, signatures, timestamp } = await request.json();

    if (!contractId || !signatures) {
      return createErrorResponse('Missing required fields: contractId, signatures');
    }

    // In a real implementation, you would:
    // 1. Send notifications to all parties
    // 2. Store execution record in database
    // 3. Generate execution certificate
    // 4. Update contract status

    const parties = Object.keys(signatures);
    const notificationData = {
      contractId: contractId,
      executedAt: timestamp,
      parties: parties,
      signatures: signatures,
      notifications: []
    };

    // Send notifications to each party
    for (const party of parties) {
      const notification = {
        party: party,
        signer: signatures[party].name,
        email: party === 'sagma' ? 'contracts@sagma.org.za' : 'contracts@edusyms.com',
        sent: true,
        timestamp: new Date().toISOString()
      };
      notificationData.notifications.push(notification);
    }

    console.log('Execution notifications sent:', notificationData);

    return createJsonResponse({
      success: true,
      message: 'Execution notifications sent successfully',
      data: notificationData
    });

  } catch (error) {
    console.error('Contract execution notification error:', error);
    return createErrorResponse('Failed to send execution notifications: ' + error.message);
  }
}

async function handleContractStatus(request) {
  try {
    const url = new URL(request.url);
    const contractId = url.searchParams.get('contractId');

    if (!contractId) {
      return createErrorResponse('Missing contractId parameter');
    }

    // In a real implementation, you would:
    // 1. Query contract status from database
    // 2. Return detailed contract information
    // 3. Include audit trail and signature data

    // Mock contract status response
    const contractStatus = {
      contractId: contractId,
      status: 'executed',
      createdAt: '2024-03-25T10:00:00Z',
      lastModified: new Date().toISOString(),
      signatures: {
        sagma: {
          name: 'John Doe',
          title: 'CEO',
          signedAt: '2024-03-25T14:30:00Z',
          ipAddress: '192.168.1.100'
        },
        edusyms: {
          name: 'Jane Smith',
          title: 'Managing Director',
          signedAt: '2024-03-25T15:45:00Z',
          ipAddress: '192.168.1.101'
        }
      },
      auditTrail: [
        {
          action: 'contract_created',
          timestamp: '2024-03-25T10:00:00Z',
          user: 'system'
        },
        {
          action: 'signature_added',
          party: 'sagma',
          timestamp: '2024-03-25T14:30:00Z',
          user: '+27762636000'
        },
        {
          action: 'signature_added',
          party: 'edusyms',
          timestamp: '2024-03-25T15:45:00Z',
          user: '+27762636001'
        },
        {
          action: 'contract_executed',
          timestamp: '2024-03-25T15:46:00Z',
          user: 'system'
        }
      ]
    };

    return createJsonResponse({
      success: true,
      data: contractStatus
    });

  } catch (error) {
    console.error('Contract status error:', error);
    return createErrorResponse('Failed to get contract status: ' + error.message);
  }
}

// Export utility functions for use in other worker files
export {
  corsHeaders,
  createJsonResponse,
  createErrorResponse,
  isValidEmail,
  generateId,
};
