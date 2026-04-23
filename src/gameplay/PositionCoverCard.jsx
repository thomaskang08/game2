import { useState } from 'react';

const style = `
  .card-bg {
    background-color: #f5f0d8;
    background-image:
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 27px,
        rgba(180,160,100,0.15) 27px,
        rgba(180,160,100,0.15) 28px
      );
  }

  input[type="radio"] {
    appearance: none;
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    border: 1.5px solid #7a6a4a;
    background: transparent;
    cursor: pointer;
    position: relative;
    flex-shrink: 0;
  }

  input[type="radio"]:checked::after {
    content: '✓';
    position: absolute;
    top: -4px;
    left: 0px;
    font-size: 15px;
    color: #8a3020;
    font-weight: bold;
    font-family: serif;
  }

  .field-underline {
    border: none;
    border-bottom: 1px solid #7a6040;
    background: transparent;
    outline: none;
    width: 100%;
    color: #1a1008;
    font-family: 'IM Fell English', serif;
    font-size: 16px;
    padding: 2px 2px 4px;
    letter-spacing: 0.3px;
    transition: border-color 0.2s, background 0.2s;
  }

  .field-underline:focus {
    border-bottom-color: #8a3020;
    background: rgba(255, 210, 160, 0.12);
  }

  .perforated-right {
    border-right: 3px dashed #c8b890;
  }
`;

function FieldRow({ cnLabel, enLabel, children }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="text-right flex-shrink-0" style={{ minWidth: 96 }}>
        <div
          className="font-noto text-xs leading-snug"
          style={{ color: '#2a2010' }}
        >
          {cnLabel}
        </div>
        <div
          className="font-fell italic text-xs leading-snug"
          style={{ color: '#4a3a20', fontSize: 12 }}
        >
          {enLabel}
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export default function PositionCoverCard({ person, className = '' }) {
  const [form, setForm] = useState({
    familyName: person?.name || '',
    givenNames: person?.nameEn || '',
    passportNo: '',
    year: '',
    month: '',
    day: '',
    gender: '',
    flightNo: '',
    nationality: '',
    signature: '',
  });

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <>
      <style>{style}</style>
      <div
        className={`card-bg w-full perforated-right rotate-[-1deg] ${className}`}
        style={{
          maxWidth: 520,
          border: '1.5px solid #c8b890',
          boxShadow: '4px 4px 0 #9a8a6a, 8px 8px 20px rgba(0,0,0,0.28)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{
            background: '#e8e0b0',
            borderBottom: '1.5px solid #c8b890',
          }}
        >
          <div className="flex-1 text-center">
            <div
              className="font-noto font-bold"
              style={{ fontSize: 24, letterSpacing: 7, color: '#2a2010' }}
            >
              外 国 人 出 境 卡
            </div>
            <div
              className="font-fell"
              style={{
                fontSize: 15,
                letterSpacing: 3,
                color: '#3a3020',
                marginTop: 2,
              }}
            >
              DEPARTURE CARD
            </div>
          </div>
          <div
            className="text-center p-2 ml-3"
            style={{
              border: '1px solid #8a7a5a',
              background: '#f0e8c0',
              minWidth: 110,
            }}
          >
            <span
              className="font-noto block"
              style={{ fontSize: 10.5, color: '#3a3020', lineHeight: 1.6 }}
            >
              请交边防检查官员查验
            </span>
            <span
              className="font-fell italic block"
              style={{ fontSize: 10, color: '#5a4a30', lineHeight: 1.5 }}
            >
              For Immigration clearance
            </span>
          </div>
        </div>

        {/* ── Form Body ── */}
        <div className="px-5 pt-4 pb-2">
          {/* Family Name */}
          <FieldRow cnLabel="姓" enLabel="Family name">
            <input
              className="field-underline"
              type="text"
              value={form.familyName}
              onChange={set('familyName')}
              autoComplete="family-name"
            />
          </FieldRow>

          {/* Given Names */}
          <FieldRow cnLabel="名" enLabel="Given names">
            <input
              className="field-underline"
              type="text"
              value={form.givenNames}
              onChange={set('givenNames')}
              autoComplete="given-name"
            />
          </FieldRow>

          {/* Passport No */}
          <FieldRow cnLabel="护照号码" enLabel="Passport No.">
            <input
              className="field-underline"
              type="text"
              value={form.passportNo}
              onChange={set('passportNo')}
              autoComplete="off"
            />
          </FieldRow>

          {/* Date of Birth + Gender */}
          <div className="flex items-end gap-2 mb-3">
            <div className="text-right flex-shrink-0" style={{ minWidth: 96 }}>
              <div
                className="font-noto text-xs leading-snug"
                style={{ color: '#2a2010' }}
              >
                出生日期
              </div>
              <div
                className="font-fell italic"
                style={{ fontSize: 12, color: '#4a3a20' }}
              >
                Date of birth
              </div>
            </div>

            {/* Year / Month / Day */}
            <div className="flex items-end gap-0 flex-1">
              <div className="flex flex-col items-center">
                <label
                  className="font-noto"
                  style={{
                    fontSize: 10.5,
                    color: '#3a3020',
                    marginBottom: 2,
                  }}
                >
                  年 Year
                </label>
                <input
                  className="field-underline text-center"
                  style={{ width: 52 }}
                  maxLength={4}
                  placeholder="YYYY"
                  value={form.year}
                  onChange={set('year')}
                />
              </div>
              <div
                style={{
                  width: 6,
                  borderBottom: '1px solid #7a6040',
                  marginBottom: 4,
                }}
              />
              <div className="flex flex-col items-center">
                <label
                  className="font-noto"
                  style={{
                    fontSize: 10.5,
                    color: '#3a3020',
                    marginBottom: 2,
                  }}
                >
                  月 Month
                </label>
                <input
                  className="field-underline text-center"
                  style={{ width: 36 }}
                  maxLength={2}
                  placeholder="MM"
                  value={form.month}
                  onChange={set('month')}
                />
              </div>
              <div
                style={{
                  width: 6,
                  borderBottom: '1px solid #7a6040',
                  marginBottom: 4,
                }}
              />
              <div className="flex flex-col items-center">
                <label
                  className="font-noto"
                  style={{
                    fontSize: 10.5,
                    color: '#3a3020',
                    marginBottom: 2,
                  }}
                >
                  日 Day
                </label>
                <input
                  className="field-underline text-center"
                  style={{ width: 36 }}
                  maxLength={2}
                  placeholder="DD"
                  value={form.day}
                  onChange={set('day')}
                />
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center gap-3 ml-2 flex-shrink-0 pb-1">
              <label className="flex items-center gap-1 cursor-pointer">
                <span
                  className="font-noto"
                  style={{ fontSize: 12, color: '#2a2010' }}
                >
                  男
                </span>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={form.gender === 'male'}
                  onChange={set('gender')}
                />
                <span
                  className="font-fell italic"
                  style={{ fontSize: 11.5, color: '#4a3a20' }}
                >
                  Male
                </span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <span
                  className="font-noto"
                  style={{ fontSize: 12, color: '#2a2010' }}
                >
                  女
                </span>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={form.gender === 'female'}
                  onChange={set('gender')}
                />
                <span
                  className="font-fell italic"
                  style={{ fontSize: 11.5, color: '#4a3a20' }}
                >
                  Female
                </span>
              </label>
            </div>
          </div>

          {/* Flight No + Nationality */}
          <div className="flex items-end gap-4 mb-4">
            <div className="flex flex-col flex-1">
              <div
                className="font-noto"
                style={{ fontSize: 11, color: '#2a2010', lineHeight: 1.5 }}
              >
                航班号/船名/车次
              </div>
              <div
                className="font-fell italic"
                style={{
                  fontSize: 10.5,
                  color: '#4a3a20',
                  lineHeight: 1.5,
                  marginBottom: 4,
                }}
              >
                Flight No./Ship's name/Train No.
              </div>
              <input
                className="field-underline"
                type="text"
                value={form.flightNo}
                onChange={set('flightNo')}
              />
            </div>
            <div className="flex flex-col flex-1">
              <div
                className="font-noto"
                style={{ fontSize: 11, color: '#2a2010', lineHeight: 1.5 }}
              >
                国籍
              </div>
              <div
                className="font-fell italic"
                style={{
                  fontSize: 10.5,
                  color: '#4a3a20',
                  lineHeight: 1.5,
                  marginBottom: 4,
                }}
              >
                Nationality
              </div>
              <input
                className="field-underline"
                type="text"
                value={form.nationality}
                onChange={set('nationality')}
              />
            </div>
          </div>

          {/* Declaration */}
          <div className="mb-3">
            <p
              className="font-noto"
              style={{ fontSize: 12, color: '#2a2010', lineHeight: 1.7 }}
            >
              以上申明真实准确。
            </p>
            <p
              className="font-fell italic"
              style={{ fontSize: 12.5, color: '#3a3020', lineHeight: 1.7 }}
            >
              I hereby declare that the statement given above is true and
              accurate.
            </p>
          </div>

          {/* Signature */}
          <div className="flex items-end gap-3 mb-4 justify-center">
            <span
              className="font-noto flex-shrink-0"
              style={{ fontSize: 13, color: '#2a2010' }}
            >
              签名{' '}
              <span className="font-fell italic" style={{ color: '#3a3020' }}>
                Signature
              </span>
            </span>
            <input
              className="field-underline flex-1"
              type="text"
              value={form.signature}
              onChange={set('signature')}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          style={{
            background: '#ede5b8',
            borderTop: '1px solid #c8b890',
            padding: '12px 20px 14px',
          }}
        >
          <p
            className="font-noto font-semibold"
            style={{ fontSize: 11.5, color: '#2a2010', lineHeight: 1.7 }}
          >
            妥善保留此卡，如遗失将会对出境造成不便。
          </p>
          <p
            className="font-fell"
            style={{ fontSize: 12.5, color: '#3a3020', lineHeight: 1.6 }}
          >
            Retain this card in your possession, failure to do so may delay your
            departure from China.
          </p>
          <p
            className="font-fell italic"
            style={{ fontSize: 12, color: '#4a3a20', marginTop: 2 }}
          >
            请注意背面重要提示。 See the back →
          </p>
        </div>
      </div>
    </>
  );
}
