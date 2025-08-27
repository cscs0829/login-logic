const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// 스크린샷 저장 디렉토리 생성
const screenshotsDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function captureScreenshots() {
    console.log('🚀 브라우저를 숨김 모드로 실행하여 스크린샷을 캡처합니다...');
    
    // 브라우저를 숨김 모드로 실행
    const browser = await chromium.launch({ 
        headless: true,  // 브라우저 숨김
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const context = await browser.newContext({
        viewport: { width: 1280, height: 720 },
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });
    
    const page = await context.newPage();
    
    try {
        // 1. 메인 페이지 캡처
        console.log('📸 1. 메인 페이지 캡처 중...');
        await page.goto(`file://${__dirname}/demo.html`);
        await page.waitForTimeout(3000); // 애니메이션 완료 대기
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '01-main-page.png'),
            fullPage: true 
        });
        console.log('✅ 메인 페이지 캡처 완료');
        
        // 2. 기능 상세보기 버튼 클릭하여 기능 카드들 표시
        console.log('📸 2. 기능 카드들 표시...');
        await page.click('#showFeatures');
        await page.waitForTimeout(1000);
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '02-features-overview.png'),
            fullPage: true 
        });
        console.log('✅ 기능 개요 캡처 완료');
        
        // 3. 로그인/회원가입 버튼 클릭
        console.log('📸 3. 인증 모달 열기...');
        await page.click('#openLogin');
        await page.waitForTimeout(2000);
        
        // 4. 이메일 입력 단계 캡처
        console.log('📸 4. 이메일 입력 단계 캡처...');
        await page.screenshot({ 
            path: path.join(screenshotsDir, '03-email-input-step.png'),
            fullPage: true 
        });
        console.log('✅ 이메일 입력 단계 캡처 완료');
        
        // 5. 반응형 디자인 테스트 (모바일)
        console.log('📸 5. 모바일 반응형 디자인 캡처...');
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(1000);
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '04-mobile-responsive.png'),
            fullPage: true 
        });
        console.log('✅ 모바일 반응형 캡처 완료');
        
        // 6. 태블릿 반응형 테스트
        console.log('📸 6. 태블릿 반응형 디자인 캡처...');
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.waitForTimeout(1000);
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '05-tablet-responsive.png'),
            fullPage: true 
        });
        console.log('✅ 태블릿 반응형 캡처 완료');
        
        // 7. 데스크톱 반응형 테스트
        console.log('📸 7. 데스크톱 반응형 디자인 캡처...');
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.waitForTimeout(1000);
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '06-desktop-responsive.png'),
            fullPage: true 
        });
        console.log('✅ 데스크톱 반응형 캡처 완료');
        
        // 8. 테스트 시나리오 섹션 캡처
        console.log('📸 8. 테스트 시나리오 섹션 캡처...');
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        });
        await page.waitForTimeout(1000);
        
        await page.screenshot({ 
            path: path.join(screenshotsDir, '07-test-scenarios.png'),
            fullPage: true 
        });
        console.log('✅ 테스트 시나리오 캡처 완료');
        
        console.log('\n🎉 모든 스크린샷 캡처가 완료되었습니다!');
        console.log(`📁 저장 위치: ${screenshotsDir}`);
        
    } catch (error) {
        console.error('❌ 스크린샷 캡처 중 오류 발생:', error);
    } finally {
        await browser.close();
    }
}

// 스크립트 실행
captureScreenshots().catch(console.error);
