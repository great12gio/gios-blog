---
title: "CISSP IT보안이론 요약 2026: 한눈에 외우기(숫자·공식·포트)"
date: 2026-12-18T10:09:00+09:00
slug: cissp-2026-09-cheatsheet
categories: ["it이론-정리노트/it보안cissp"]
tags: ["CISSP", "정보보안", "IT보안"]
---

> 2022년에 쓴 「CISSP IT보안이론 요약」 19편을 ISC2 출제범위(2024-04 시행본, 2027-04-15 시행본) 기준으로 새로 쓴 연재입니다. 🆕24 = 2024판 신규, 🆕27 = 2027판 신규, 🔄 = 2022년 글 내용 수정.

## 공식
| 공식 | 내용 |
|---|---|
| SLE = AV × EF | 단일 예상 손실 |
| ALE = SLE × ARO | 연간 예상 손실 |
| 대책 가치 = ALE(전) − ALE(후) − ACS | 양수면 도입 |
| 위험 = 위협 × 취약점 | (× 영향) |
| 대칭키 개수 = n(n−1)/2 | 비대칭은 2n |
| RTO + WRT ≤ MTD | BIA |
| 생일 공격 ≈ 2^(n/2) | n = 해시 출력 비트 |
| 가용성 = MTBF ÷ (MTBF + MTTR) | — |

## 시간·기한
| 항목 | 값 |
|---|---|
| GDPR 침해 통지 | 72시간 |
| SEC 중대 사고 공시 | 중대성 판단 후 4영업일 |
| 저작권 | 사후 70년 / 업무저작물 95년(발행)·120년(창작) 중 짧은 것 |
| 특허 | 출원 후 20년 |
| 상표 | 10년, 무한 갱신 |
| Kerberos 시간 오차 | 기본 5분 |
| 공인 TLS 인증서 최대 유효기간 | 2026-03-15부터 200일 → 2027-03-15부터 100일 → 2029-03-15부터 47일 |
| 3DES 암호화 | 2023년 말 이후 NIST 불허 |
| SHA-1 | NIST 2030년까지 퇴출 |
| 양자 취약 공개키(RSA·ECC) | NIST IR 8547: 2030 이후 deprecated, 2035 이후 disallowed |
| 책임 있는 공개 | 통상 90일 |
| CISSP 시험 | 3시간, 100~150문항, 700/1000 |
| 2027 출제범위 | 2027-04-15 시행 |

## 키·블록 길이
| 알고리즘 | 값 |
|---|---|
| AES | 블록 128, 키 128/192/256, 라운드 10/12/14 |
| DES | 블록 64, 키 56(+8 패리티), 16라운드 |
| 3DES | 키 112/168 |
| RSA | 최소 2048, 128비트 보안 = 3072 |
| ECC | 256 ≈ RSA 3072 |
| SHA-1 / SHA-256 / MD5 | 160 / 256 / 128 |

## 포트
| 포트 | 서비스 |
|---|---|
| 20/21 | FTP(데이터/제어) |
| 22 | SSH, SFTP, SCP |
| 23 | Telnet |
| 25 | SMTP (587 제출, 465 SMTPS) |
| 49 | TACACS+ |
| 53 | DNS (TCP/UDP) |
| 67/68 | DHCP (UDP) |
| 69 | TFTP (UDP) |
| 80 / 443 | HTTP / HTTPS |
| 88 | Kerberos |
| 110 / 995 | POP3 / POP3S |
| 123 | NTP |
| 137~139 | NetBIOS |
| 143 / 993 | IMAP / IMAPS |
| 161/162 | SNMP / Trap (UDP) |
| 389 / 636 | LDAP / LDAPS |
| 445 | SMB |
| 500 / 4500 | IKE / IPsec NAT-T (UDP) |
| 514 | Syslog (UDP) |
| 515 | LPD |
| 853 | DNS over TLS |
| 1433 / 1521 / 3306 | MS SQL / Oracle / MySQL |
| 1812/1813 | RADIUS 인증/계정 |
| 1701 / 1723 | L2TP / PPTP |
| 2049 | NFS |
| 3389 | RDP |
| 3868 | Diameter |

## 혼동 쌍
| A | B |
|---|---|
| BLP: 기밀성, No Read Up / No Write Down | Biba: 무결성, No Read Down / No Write Up |
| Type I = FRR(정당 사용자 거부) | Type II = FAR(비인가자 수락, 더 위험) |
| 증분: 마지막 백업 이후, 복원 시 전체+모든 증분 | 차등: 마지막 전체 이후, 복원 시 전체+마지막 차등 |
| Due diligence: 조사·계획 수립 | Due care: 실행·유지 |
| 형사: 합리적 의심 없는 입증 | 민사: 증거의 우위 |
| 유인(enticement): 합법 | 함정(entrapment): 불법 |
| Fail-secure: 잠김 | Fail-safe: 사람 안전(열림) |
| AH: 무결성·인증, 암호화 X | ESP: 암호화 + 무결성 |
| 전송 모드: 페이로드 | 터널 모드: 패킷 전체 |
| OAuth 2.0: 인가 | OIDC: 인증(ID 토큰) |
| SOC 1: 재무 | SOC 2: 보안 등 TSC / SOC 3: 공개 요약 |
| Type I: 시점, 설계 | Type II: 기간, 운영 효과성 |
| PP: 고객 요구 | ST: 벤더 주장 |
| 범위 조정(Scoping): 해당 통제 선택 | 맞춤(Tailoring): 통제 조정 |
| 통제자(Controller): 목적 결정 | 처리자(Processor): 대리 처리 |
| 가명처리: 재식별 가능(개인정보) | 익명처리: 재식별 불가 |
| Clear: 내부 재사용 | Purge: 외부 재사용 가능 / Destroy: 재사용 불가 |
| 디가우징: HDD·테이프 | SSD: 암호화 소거·파괴 |
| IDS: 탐지(대역 외) | IPS: 차단(인라인) |
| 시그니처 탐지: 오탐 적음, 제로데이 X | 이상 탐지: 제로데이 O, 오탐 많음 |
| SAST: 소스, 실행 X | DAST: 실행 중 |
| 북-남: 내부↔외부 | 동-서: 내부↔내부 |
| RADIUS: UDP, 비밀번호만 암호화 | TACACS+: TCP 49, 전체 암호화, AAA 분리 |
| HOTP: 카운터 | TOTP: 시간 |
| 병렬 테스트: 주 사이트 계속 운영 | 완전 중단 테스트: 주 사이트 중단 |
| 복구: 가장 중요한 업무부터 | 주 사이트 복귀: 가장 덜 중요한 업무부터 |

## 순서 암기
- OSI(7→1): All People Seem To Need Data Processing
- RMF: Prepare → Categorize → Select → Implement → Assess → Authorize → Monitor
- NIST CSF 2.0: Govern · Identify · Protect · Detect · Respond · Recover
- 사고 관리(ISC2): Detection → Response → Mitigation → Reporting → Recovery → Remediation → Lessons learned
- 물리 통제: Deter → Deny → Detect → Delay
- CMMI: Initial → Managed(Repeatable) → Defined → Quantitatively Managed → Optimizing
- IDEAL: Initiating → Diagnosing → Establishing → Acting → Learning
- BCP: 범위·계획 → BIA → 연속성 계획 → 승인·구현 → 훈련·유지
- 패치: 평가 → 테스트 → 승인 → 배포 → 검증
- 윤리 규범: 사회 → 정직·합법 → 주요 이해관계자 → 직업
- 휘발성 순서: 레지스터·캐시 → 메모리 → 임시 파일 → 디스크 → 원격 로그 → 보관 매체
- 화재 단계: 초기(이온화) → 연기 → 불꽃 → 열

---

### 연재 목록

1. [CISSP IT보안이론 요약 2026: 개요와 출제범위 변경(2024·2027)](/2026/12/18/cissp-2026-00-overview/)
2. [CISSP IT보안이론 요약 2026: D1 보안 거버넌스와 위험관리](/2026/12/18/cissp-2026-01-d1-governance-risk/)
3. [CISSP IT보안이론 요약 2026: D2 자산 보안](/2026/12/18/cissp-2026-02-d2-asset-security/)
4. [CISSP IT보안이론 요약 2026: D3 보안 아키텍처와 엔지니어링](/2026/12/18/cissp-2026-03-d3-architecture-engineering/)
5. [CISSP IT보안이론 요약 2026: D4 통신과 네트워크 보안](/2026/12/18/cissp-2026-04-d4-network-security/)
6. [CISSP IT보안이론 요약 2026: D5 신원과 접근관리(IAM)](/2026/12/18/cissp-2026-05-d5-iam/)
7. [CISSP IT보안이론 요약 2026: D6 보안 평가와 테스트](/2026/12/18/cissp-2026-06-d6-assessment-testing/)
8. [CISSP IT보안이론 요약 2026: D7 보안 운영](/2026/12/18/cissp-2026-07-d7-security-operations/)
9. [CISSP IT보안이론 요약 2026: D8 소프트웨어 개발 보안](/2026/12/18/cissp-2026-08-d8-software-security/)
10. **CISSP IT보안이론 요약 2026: 한눈에 외우기(숫자·공식·포트)** (지금 글)
