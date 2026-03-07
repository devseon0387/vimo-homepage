import { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "비디오모먼트 개인정보처리방침",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-20 px-4">
        <div className="max-w-3xl mx-auto prose prose-invert prose-sm">
          <h1 className="text-3xl font-bold mb-8">개인정보처리방침</h1>

          <p className="text-muted leading-relaxed">
            비디오모먼트(이하 &quot;회사&quot;)는 「개인정보 보호법」에 따라 이용자의 개인정보를
            보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여
            다음과 같이 개인정보처리방침을 수립·공개합니다.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-4">1. 수집하는 개인정보 항목</h2>
          <p className="text-muted leading-relaxed">
            회사는 문의 접수를 위해 다음의 개인정보를 수집합니다.
          </p>
          <ul className="text-muted space-y-1 list-disc pl-5">
            <li>필수항목: 이름, 이메일, 연락처</li>
            <li>선택항목: 프로젝트 유형, 프로젝트 내용, 참고 영상</li>
          </ul>

          <h2 className="text-xl font-semibold mt-10 mb-4">2. 개인정보의 수집 및 이용 목적</h2>
          <ul className="text-muted space-y-1 list-disc pl-5">
            <li>프로젝트 문의 접수 및 상담</li>
            <li>문의에 대한 회신 및 안내</li>
          </ul>

          <h2 className="text-xl font-semibold mt-10 mb-4">3. 개인정보의 보유 및 이용 기간</h2>
          <p className="text-muted leading-relaxed">
            수집된 개인정보는 문의 처리 완료 후 <strong>6개월</strong> 이내에 파기합니다.
            단, 관련 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-4">4. 개인정보의 제3자 제공</h2>
          <p className="text-muted leading-relaxed">
            회사는 이용자의 동의 없이 개인정보를 외부에 제공하지 않습니다.
            문의 내용은 회사가 이용하는 데이터베이스에 안전하게 저장되며,
            외부 서비스로 전달되지 않습니다.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-4">5. 개인정보의 파기 절차 및 방법</h2>
          <p className="text-muted leading-relaxed">
            보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 지체 없이 파기합니다.
            전자적 파일 형태의 정보는 복구할 수 없는 방법으로 영구 삭제합니다.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-4">6. 정보주체의 권리</h2>
          <p className="text-muted leading-relaxed">
            이용자는 언제든지 자신의 개인정보에 대해 열람, 수정, 삭제, 처리 정지를
            요청할 수 있습니다. 관련 요청은 아래 연락처로 문의해주세요.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-4">7. 개인정보 보호책임자</h2>
          <ul className="text-muted space-y-1 list-disc pl-5">
            <li>담당자: 경성진(경세온)</li>
            <li>이메일: hello@videomoment.kr</li>
          </ul>

          <p className="text-muted text-xs mt-12">
            본 방침은 2026년 3월 7일부터 시행됩니다.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
