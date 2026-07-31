// 특정 섹션으로 부드럽게 이동하는 함수
function scrollToSection(id){

    document.getElementById(id)
    .scrollIntoView({
        behavior:'smooth'
    });
}


// Contact 폼 입력값 유효성 검사 함수
function validateForm(){

    const name =
    document.getElementById('name')
    .value.trim();

    const email =
    document.getElementById('email')
    .value.trim();

    const message =
    document.getElementById('message')
    .value.trim();

    if(name === ''){
        alert('이름을 입력하세요.');
        return false;
    }

    if(!email.includes('@')){
        alert('올바른 이메일 형식을 입력하세요.');
        return false;
    }

    if(message === ''){
        alert('메시지를 입력하세요.');
        return false;
    }

    return true;
}


// 카드 클릭 시 모달 창을 띄우기 위한 요소 선택
const cards =
document.querySelectorAll('.card');

const modal =
document.getElementById('modal');

const modalText =
document.getElementById('modal-text');

const closeBtn =
document.querySelector('.close');


// 카드 클릭 이벤트 처리 및 프로젝트별 내용 출력
cards.forEach((card, index)=>{

    card.addEventListener('click', ()=>{

        modal.classList.add('show');

        if(index === 0){

            modalText.innerHTML = `
            <div class="project-detail">

                <h2>RF Amplifier Design</h2>

                <p class="project-summary">
                Keysight ADS를 이용하여 10 GHz에서 동작하는
                Cascode 구조의 RF 증폭기를 설계하고,
                바이어스 조건과 임피던스 매칭 및 안정도를 분석하였다.
                </p>

                <hr>

                <h3>1. RF 증폭기 전체 회로 구성</h3>

                <img
                src="media/stretch.png"
                alt="ADS로 설계한 RF 증폭기 전체 회로도"
                class="project-image">

                <p>
                Keysight ADS를 이용하여 Cascode 구조의 RF 증폭기 회로를
                구성하였다. 트랜지스터의 게이트와 드레인에 각각 바이어스
                전압을 인가하고, DC Feed와 DC Block을 사용하여
                직류 바이어스 경로와 고주파 신호 경로를 분리하였다.
                </p>

                <p>
                입력단과 출력단에는 인덕터와 커패시터로 구성된
                임피던스 매칭 회로를 적용하였다. 각 소자의 값을 조정하여
                10 GHz에서 입력 및 출력 임피던스가 50Ω에 가까워지도록
                회로를 최적화하였다.
                </p>

                <div class="info-box">
                    <p><strong>설계 주파수:</strong> 10 GHz</p>
                    <p><strong>회로 구조:</strong> NMOS Cascode Amplifier</p>
                    <p><strong>사용 프로그램:</strong> Keysight ADS</p>
                </div>

                <h3>2. FET Curve 및 Bias Point 분석</h3>

                 <img
                 src="media/FET.png"
alt="FET Curve"
class="project-image">

<p>
FET Curve Tracer를 이용하여 Gate Bias를 변화시키면서
Drain 전류(IDS)와 Drain 전압(VDS)의 관계를 분석하였다.
VGS가 증가할수록 IDS가 증가하며, 약 0.5 V 이후부터
포화영역(Saturation Region)에 진입하는 것을 확인하였다.
</p>

<img
src="media/Bias.png"
alt="Bias Point"
class="project-image">

<p>
Bias Characteristic 분석을 통해 Cascode 증폭기의 동작점을
선정하였다. 선택된 Bias Point는 포화영역에 위치하여
안정적인 증폭 동작이 가능하며, RF 증폭기의 선형성을 확보할 수
있는 조건임을 확인하였다.
</p>

<table class="project-table">

    <thead>
        <tr>
            <th>Bias Parameter</th>
            <th>Value</th>
        </tr>
    </thead>

    <tbody>

        <tr>
            <td>VGS</td>
            <td>-0.10 V</td>
        </tr>

        <tr>
            <td>VDS</td>
            <td>0.75 V</td>
        </tr>

        <tr>
            <td>IDS</td>
            <td>41.0 mA</td>
        </tr>

        <tr>
            <td>Device Power</td>
            <td>30.75 mW</td>
        </tr>

        <tr>
            <td>Operating Region</td>
            <td>Saturation</td>
        </tr>

    </tbody>

</table>

              <h3>3. S-Parameter 분석</h3>

<img
src="media/Sparameter.png"
alt="S Parameter Simulation"
class="project-image">

<p>
S-Parameter 시뮬레이션을 수행하여 10 GHz에서 RF 증폭기의
입력 및 출력 반사 특성과 전력 전달 특성을 분석하였다.
입력과 출력 모두 우수한 임피던스 매칭 특성을 보였으며,
충분한 전력 이득을 확보하였다.
</p>

<table class="project-table">

    <thead>
        <tr>
            <th>Parameter</th>
            <th>Value (10 GHz)</th>
            <th>Analysis</th>
        </tr>
    </thead>

    <tbody>

        <tr>
            <td>S11</td>
            <td>-23.277 dB</td>
            <td>우수한 입력 임피던스 매칭</td>
        </tr>

        <tr>
            <td>S21</td>
            <td>20.767 dB</td>
            <td>약 20.8 dB의 전력 이득 확보</td>
        </tr>

        <tr>
            <td>S12</td>
            <td>-11.402 dB</td>
            <td>역방향 전달이 작아 안정적인 증폭 특성</td>
        </tr>

        <tr>
            <td>S22</td>
            <td>-57.44 dB</td>
            <td>우수한 출력 임피던스 매칭</td>
        </tr>

    </tbody>

</table>

                <h3>4. Stability Factor 분석</h3>

<p>
RF 증폭기의 발진 가능성을 검토하기 위해 K Factor,
Mu Factor(μ) 및 K-Δ 판별법을 이용하여 안정도를 분석하였다.
</p>

<h4>4-1. K Factor 분석</h4>

<img
src="media/Kfactor.png"
alt="K Factor 분석 결과"
class="project-image">

<p>
10 GHz에서 K Factor는 1.663으로 나타났다.
K가 1보다 크므로 안정 조건을 만족함을 확인하였다.
</p>

<h4>4-2. Mu Factor 분석</h4>

<img
src="media/Mufactor.png"
alt="Mu Factor 분석 결과"
class="project-image">

<p>
10 GHz에서 Mu Factor는 2.791로 나타났다.
Mu Factor가 1보다 크므로 회로가 안정 조건을 만족함을 확인하였다.
</p>

<h4>4-3. K-Δ 안정도 판별</h4>

<img
src="media/Kdelta.png"
alt="K Delta 안정도 판별 결과"
class="project-image">

<p>
K-Δ 판별법을 이용하여 K &gt; 1 및 |Δ| &lt; 1 조건을
검토하였다. 분석 결과 두 조건을 모두 만족하여
10 GHz에서 회로가 무조건 안정 상태임을 확인하였다.
</p>

<table class="project-table">

    <thead>
        <tr>
            <th>안정도 항목</th>
            <th>분석 결과</th>
            <th>판별</th>
        </tr>
    </thead>

    <tbody>

        <tr>
            <td>K Factor</td>
            <td>1.663</td>
            <td>K &gt; 1, 안정 조건 만족</td>
        </tr>

        <tr>
            <td>Mu Factor (μ)</td>
            <td>2.791</td>
            <td>μ &gt; 1, 안정 조건 만족</td>
        </tr>

        <tr>
            <td>K-Δ Criterion</td>
            <td>K &gt; 1, |Δ| &lt; 1</td>
            <td>무조건 안정 조건 만족</td>
        </tr>

    </tbody>

</table>

<div class="info-box">
    <p>
    <strong>분석 결과:</strong>
    K Factor, Mu Factor 및 K-Δ 판별 결과를 종합하여
    10 GHz에서 RF 증폭기가 무조건 안정
    (Unconditionally Stable) 상태임을 확인하였다.
    </p>
</div>

                <h3>5. RF Performance Analysis</h3>

<p>
RF 증폭기의 성능을 평가하기 위해 Noise Figure와 Maximum Gain을
분석하였다. Noise Figure를 통해 회로의 잡음 특성을 확인하고,
Maximum Gain을 이용하여 증폭기의 최대 이득 특성을 평가하였다.
</p>

<h4>5-1. Noise Figure Analysis</h4>

<img
src="media/NoiseFigure.png"
alt="Noise Figure Analysis"
class="project-image">

<p>
Noise Figure(NF)를 분석하여 RF 증폭기에서 발생하는 잡음 특성을
평가하였다. 10 GHz에서 낮은 Noise Figure를 유지하여
우수한 저잡음 특성을 확보하였으며, 수신 회로에 적용 가능한
성능을 확인하였다.
</p>

<h4>5-2. Maximum Gain Analysis</h4>

<img
src="media/MaximumGain.png"
alt="Maximum Gain Analysis"
class="project-image">

<p>
Maximum Gain 분석을 통해 RF 증폭기의 최대 전력 이득을
확인하였다. 설계 목표 주파수인 10 GHz에서 충분한 Gain을
확보하였으며, 안정적인 증폭 특성을 만족하는 것을 확인하였다.
</p>

<table class="project-table">

    <thead>
        <tr>
            <th>Performance Item</th>
            <th>Analysis</th>
        </tr>
    </thead>

    <tbody>

        <tr>
            <td>Noise Figure</td>
            <td>저잡음 특성 확보 및 수신 성능 향상</td>
        </tr>

        <tr>
            <td>Maximum Gain</td>
            <td>10 GHz에서 충분한 전력 이득 확보</td>
        </tr>

    </tbody>

</table>

<div class="info-box">
    <p>
    <strong>분석 결과:</strong>
    Noise Figure와 Maximum Gain 분석을 통해 설계한 RF 증폭기가
    저잡음 특성과 충분한 전력 이득을 동시에 만족하며,
    목표 주파수에서 안정적인 성능을 제공함을 확인하였다.
    </p>
</div>

                <h3>6. Project Result</h3>

<p>
설계한 Cascode RF Amplifier의 성능을 종합적으로 평가하기 위해
Figure of Merit(FoM)를 계산하였다. FoM은 Fractional Bandwidth,
Gain, Noise Figure 및 소비전력을 종합적으로 고려하는 성능
평가 지표이다.
</p>

<h4>6-1. Figure of Merit (FoM)</h4>

<img
    src="media/Calculate.png"
    alt="Figure of Merit Calculation Formula"
    class="project-image"
>

<p>
FoM은 Fractional Bandwidth(fBW), 최대 Gain(S21),
Noise Figure(NF) 및 소비전력(Pdiss)을 이용하여 계산하였다.
</p>

<div class="calculation-box">
    <h4>FoM Calculation</h4>

    <p class="calculation-line">
        FoM = (fBW × S<sub>21</sub>) /
        ((NF − 1) × P<sub>diss</sub>)
    </p>

    <p class="calculation-line">
        = (11.10 × 11.203) /
        ((17.830 − 1) × 0.0287)
    </p>

    <p class="calculation-line">
        = 124.3533 / 0.4830
    </p>

    <p class="calculation-result">
        FoM = 257.45
    </p>
</div>

<h4>6-2. Final Performance Summary</h4>

<table class="project-table">
    <thead>
        <tr>
            <th>Performance Item</th>
            <th>Result</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <td>Operating Frequency</td>
            <td>10 GHz</td>
        </tr>

        <tr>
            <td>S11</td>
            <td>-23.277 dB</td>
        </tr>

        <tr>
            <td>S21</td>
            <td>20.767 dB</td>
        </tr>

        <tr>
            <td>S12</td>
            <td>-11.402 dB</td>
        </tr>

        <tr>
            <td>S22</td>
            <td>-57.440 dB</td>
        </tr>

        <tr>
            <td>Noise Figure</td>
            <td>1.662 dB</td>
        </tr>

        <tr>
            <td>Maximum Gain</td>
            <td>11.227 dB</td>
        </tr>

        <tr>
            <td>K Factor</td>
            <td>1.663</td>
        </tr>

        <tr>
            <td>Mu Factor</td>
            <td>2.791</td>
        </tr>

        <tr>
            <td>Fractional Bandwidth</td>
            <td>11.10</td>
        </tr>

        <tr>
            <td>Power Dissipation</td>
            <td>0.0287 W</td>
        </tr>

        <tr>
            <td>Figure of Merit</td>
            <td><strong>257.45</strong></td>
        </tr>
    </tbody>
</table>

<div class="info-box">
    <p>
        <strong>Final Result:</strong><br>
        S-Parameter, Stability Analysis, Noise Figure, Maximum Gain 및
        Figure of Merit를 종합적으로 분석하였다. 설계한
        Cascode RF Amplifier는 10 GHz에서 안정적인 증폭 특성을
        나타냈으며, 최종 FoM은 <strong>257.45</strong>로 계산되었다.
    </p>
</div>
            `;

        } else if(index === 1){

            modalText.innerHTML = `
            <div class="project-detail">

                <h2>Power System Engineering</h2>

                <p class="project-summary">
                송배전공학과 전력공학을 기반으로 전력계통에서
                전기에너지가 발전소에서 수용가까지 전달되는 과정을 분석하였다.
                </p>

                <img
                src="media/power.png"
                alt="전력계통 분석 프로젝트"
                class="project-image">

                <h3>프로젝트 개요</h3>

                <p>
                발전소에서 생산된 전력이 송전선로와 변전소를 거쳐
                수용가까지 전달되는 과정을 분석하였다.
                </p>

                <p>
                부하 변동에 따른 전압 안정도와 역률,
                송전 효율 및 전력 손실을 중심으로
                전력 시스템의 안정적인 운영 조건을 검토하였다.
                </p>

                <h3>주요 수행 내용</h3>

                <div class="result-box">
                    <p>✔ 송전선로의 전압강하 계산</p>
                    <p>✔ 유효전력과 무효전력 분석</p>
                    <p>✔ 역률과 전력 손실 계산</p>
                    <p>✔ 송전 효율 및 전압 안정도 검토</p>
                </div>

            </div>
            `;

        } else {

            modalText.innerHTML = `
            <div class="project-detail">

                <h2>Analog Circuit Design</h2>

                <p class="project-summary">
                전자회로 설계를 기반으로 Op-Amp를 이용한
                신호 증폭 회로와 필터 회로의 동작 원리를 분석하였다.
                </p>

                <img
                src="media/analog.png"
                alt="아날로그 회로 설계 프로젝트"
                class="project-image">

                <h3>프로젝트 개요</h3>

                <p>
                아날로그 증폭기와 필터 회로의 동작 원리를 분석하고,
                입력 신호의 크기와 주파수 변화에 따른
                출력 신호의 특성을 확인하였다.
                </p>

                <p>
                Gain, Bandwidth 및 Bode Plot을 중심으로
                회로의 주파수 응답과 성능을 해석하였다.
                </p>

                <h3>주요 수행 내용</h3>

                <div class="result-box">
                    <p>✔ 반전 및 비반전 증폭기 분석</p>
                    <p>✔ 증폭기의 전압 이득 계산</p>
                    <p>✔ Low Pass Filter 및 High Pass Filter 분석</p>
                    <p>✔ Bode Plot을 이용한 주파수 응답 확인</p>
                    <p>✔ Gain과 Bandwidth의 관계 분석</p>
                </div>

            </div>
            `;
        }
    });
});


// 닫기 버튼 클릭 시 모달 창 닫기
closeBtn.onclick = ()=>{

    modal.classList.remove('show');
};


// 모달 바깥 영역 클릭 시 모달 닫기
window.onclick = (e)=>{

    if(e.target === modal){

        modal.classList.remove('show');
    }
};


// 슬라이드에 표시할 이미지와 제목
const slideImages = [

    {
        src:'media/transmission.png',
        text:'RF Transmission Line'
    },

    {
        src:'media/power.png',
        text:'Power System Engineering'
    },

    {
        src:'media/analog.png',
        text:'Analog Circuit Design'
    }
];

let currentSlide = 0;


// 슬라이드 요소 선택
const slideImage =
document.getElementById('slideImage');

const slideText =
document.getElementById('slideText');

const prevBtn =
document.getElementById('prevBtn');

const nextBtn =
document.getElementById('nextBtn');


// 현재 번호에 맞는 슬라이드를 화면에 표시
function showSlide(index){

    slideImage.src =
    slideImages[index].src;

    slideText.textContent =
    slideImages[index].text;
}


// 다음 슬라이드
function nextSlide(){

    currentSlide =
    (currentSlide + 1) % slideImages.length;

    showSlide(currentSlide);
}


function prevSlide(){

    currentSlide =
    (currentSlide - 1 + slideImages.length)
    % slideImages.length;

    showSlide(currentSlide);
}

nextBtn.addEventListener(
    'click',
    nextSlide
);

prevBtn.addEventListener(
    'click',
    prevSlide
);


showSlide(currentSlide);

setInterval(nextSlide, 3000);