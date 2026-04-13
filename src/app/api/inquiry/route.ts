import { NextResponse } from "next/server";

type InquiryPayload = {
  company: string;
  managerName: string;
  email: string;
  phone: string;
  productGroup: string;
  usage: string;
  estimatedVolume: string;
  requestDetail: string;
};

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const required = [
      body.company,
      body.managerName,
      body.email,
      body.phone,
      body.productGroup,
      body.usage,
      body.estimatedVolume,
      body.requestDetail
    ];

    if (required.some((value) => !value || !value.trim())) {
      return NextResponse.json({ message: "필수 항목을 모두 입력해 주세요." }, { status: 400 });
    }

    const hasResendKey = Boolean(process.env.RESEND_API_KEY);
    const hasSmtpConfig = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
    const mailTo = process.env.MAIL_TO || "eugene85@daesang.com";
    const fromAddress = process.env.MAIL_FROM || "inquiry@daesangdives.local";

    if (!hasResendKey && !hasSmtpConfig) {
      return NextResponse.json(
        {
          message:
            "문의가 접수되었습니다. 현재는 메일 연동 전 상태입니다. RESEND_API_KEY를 설정하면 즉시 실발송 연동이 가능합니다."
        },
        { status: 200 }
      );
    }

    const subject = `[대상다이브스 문의] ${body.company} - ${body.productGroup}`;
    const plainText = `
회사명: ${body.company}
담당자명: ${body.managerName}
이메일: ${body.email}
연락처: ${body.phone}
관심 제품군: ${body.productGroup}
적용 제품/용도: ${body.usage}
예상 사용량: ${body.estimatedVolume}
요청사항: ${body.requestDetail}
`.trim();

    const html = `
      <h2>대상다이브스 B2B 문의 접수</h2>
      <table style="border-collapse:collapse;width:100%;max-width:680px;">
        <tbody>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>회사명</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.company)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>담당자명</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.managerName)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>이메일</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.email)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>연락처</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.phone)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>관심 제품군</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.productGroup)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>적용 제품/용도</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.usage)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>예상 사용량</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(body.estimatedVolume)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;"><strong>요청사항</strong></td><td style="padding:8px;border:1px solid #ddd;white-space:pre-wrap;">${escapeHtml(body.requestDetail)}</td></tr>
        </tbody>
      </table>
    `;

    if (hasResendKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [mailTo],
          reply_to: body.email,
          subject,
          text: plainText,
          html
        })
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        return NextResponse.json(
          { message: `메일 발송에 실패했습니다. 설정을 확인해 주세요. (${errorText})` },
          { status: 502 }
        );
      }
    }

    // SMTP 경로는 nodemailer 의존성이 필요하여 현재는 설정 감지까지 제공합니다.
    // 필요 시 다음 단계에서 nodemailer를 추가해 SMTP 발송 로직을 동일 위치에 연결하면 됩니다.
    return NextResponse.json(
      {
        message: "문의가 접수되었습니다. 담당자 확인 후 회신드리겠습니다."
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ message: "서버 처리 중 오류가 발생했습니다." }, { status: 500 });
  }
}
