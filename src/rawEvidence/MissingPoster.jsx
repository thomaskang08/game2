import React from 'react';
import bryanPhoto from '../assets/people/bryan2.png';

const MissingPoster = () => {
  return (
    <div className="w-full h-full bg-gray-200 p-8 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full">
        {/* Photo at Top */}
        <div className="w-64 h-80 mx-auto mb-8 flex items-center justify-center overflow-hidden">
          <img
            src={bryanPhoto}
            alt="Bryan"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Two Column Layout: Chinese Left, English Right */}
        <div className="flex gap-8 mb-8">
          {/* Chinese Section - Left */}
          <div className="flex-1">
            {/* Chinese Title */}
            <h1
              className="text-5xl font-bold mb-6 text-center"
              style={{ fontFamily: 'CHN Types, sans-serif' }}
            >
              寻人启示
            </h1>

            {/* Chinese Info */}
            <div
              className="space-y-3"
              style={{ fontFamily: 'CHN Types, sans-serif' }}
            >
              <p className="text-lg">
                <span className="font-bold">姓名：</span>布莱恩（包弟兄）
              </p>
            </div>

            {/* Chinese Description */}
            <div
              className="mt-6 text-base leading-relaxed"
              style={{ fontFamily: 'CHN Types, sans-serif' }}
            >
              <p>
                该走失人员最后于 1996年8月16日 下午3:30左右
                出现在永兴路3单元667号。
              </p>
            </div>

            {/* Contact Section - Chinese */}
            <div
              className="mt-6"
              style={{ fontFamily: 'CHN Types, sans-serif' }}
            >
              <h3 className="text-md font-bold mb-3">联系电话</h3>
              <p className="text-base mb-1">刘跃云：18273969236 (家属代表）</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                望有好心人见到此人者及时与我们进行联系，好人一生平安
              </p>
            </div>
          </div>

          {/* English Section - Right */}
          <div className="flex-1 font-newspaper">
            {/* English Title */}
            <h1 className="text-2xl font-bold mb-6 text-center">
              MISSING PERSON
            </h1>

            {/* English Info */}
            <div className="space-y-3">
              <p className="text-md">
                <span className="font-bold">Name:</span> Bryan (Brother Bao)
              </p>
            </div>

            {/* English Description */}
            <div className="mt-6 text-base text-sm">
              <p>
                Last seen at Yong Xing Unit 3, 667 Hao on August 16, 1996, at
                approximately 3:30 PM.
              </p>
            </div>

            {/* Contact Section - English */}
            <div className="mt-6">
              <h3 className="text-xl font-bold mb-3">Contact Numbers</h3>
              <p className="text-base mb-1">
                Liu Yueyun: 18273969236 (Family representative)
              </p>
            </div>
          </div>
        </div>

        {/* Stamp at Bottom */}
        <div className="mt-auto flex justify-center pb-8 absolute top-5 rotate-12 w-full">
          <div className="w-32 h-32 rounded-full border-4 border-red-500 flex items-center justify-center">
            <div
              className="text-center text-red-500 text-xs font-bold leading-tight"
              style={{ fontFamily: 'CHN Types, sans-serif' }}
            >
              <div>Baihang Translation Co., Ltd.</div>
              <div className="mt-1">百行翻译</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissingPoster;
