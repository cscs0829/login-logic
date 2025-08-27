const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// 동영상 저장 디렉토리 생성
const videosDir = path.join(__dirname, 'videos');
if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
}

async function captureVideo() {
    console.log('🎥 브라우저를 숨김 모드로 실행하여 동영상을 녹화합니다...');
    
    // 브라우저를 숨김 모드로 실행 (동영상 녹화 활성화)
    const browser = await chromium.launch({ 
        headless: true,  // 브라우저 숨김
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const context = await browser.newContext({
        viewport: { width: 1280, height: 720 },
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        // 동영상 녹화 설정
        recordVideo: {
            dir: videosDir,
            size: { width: 1280, height: 720 }
        }
    });
    
    const page = await context.newPage();
    
    try {
        console.log('🎬 1. 메인 페이지 로딩 및 애니메이션 대기...');
        await page.goto(`file://${__dirname}/demo.html`);
        await page.waitForTimeout(3000); // 애니메이션 완료 대기
        
        console.log('🎬 2. 로그인/회원가입 버튼 클릭...');
        await page.click('#openLogin');
        await page.waitForTimeout(2000);
        
        console.log('🎬 3. 기존 회원 로그인 플로우 시연...');
        // 이메일 입력
        await page.fill('input[type="email"]', 'test@example.com');
        await page.waitForTimeout(1000);
        
        // 다음 버튼 클릭
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 비밀번호 입력
        await page.fill('input[type="password"]', '123456');
        await page.waitForTimeout(1000);
        
        // 로그인 버튼 클릭
        await page.click('button:contains("로그인")');
        await page.waitForTimeout(3000); // 로그인 처리 대기
        
        console.log('🎬 4. 회원가입 플로우 시연...');
        // 뒤로 가기해서 이메일 단계로
        await page.click('.back-button');
        await page.waitForTimeout(1000);
        await page.click('.back-button');
        await page.waitForTimeout(1000);
        
        // 이메일 필드 클리어
        await page.fill('input[type="email"]', '');
        await page.waitForTimeout(500);
        
        // 새로운 이메일 입력
        await page.fill('input[type="email"]', 'newuser@example.com');
        await page.waitForTimeout(1000);
        
        // 다음 버튼 클릭
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 전화번호 입력
        await page.fill('input[type="tel"]', '010-9876-5432');
        await page.waitForTimeout(1000);
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 이름 입력
        await page.fill('input[type="text"]', '홍길동');
        await page.waitForTimeout(1000);
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 나이 입력
        await page.fill('input[type="number"]', '30');
        await page.waitForTimeout(1000);
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 성별 선택
        await page.click('.gender-option[data-value="male"]');
        await page.waitForTimeout(1000);
        await page.click('button:contains("다음")');
        await page.waitForTimeout(2000);
        
        // 비밀번호 설정
        await page.fill('input[type="password"]', '123456');
        await page.waitForTimeout(1000);
        await page.fill('input[type="password"]:nth-of-type(2)', '123456');
        await page.waitForTimeout(1000);
        
        // 회원가입 버튼 클릭
        await page.click('button:contains("회원가입")');
        await page.waitForTimeout(3000); // 회원가입 처리 대기
        
        console.log('🎬 5. 반응형 디자인 시연...');
        // 모바일 크기로 변경
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(2000);
        
        // 태블릿 크기로 변경
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.waitForTimeout(2000);
        
        // 데스크톱 크기로 변경
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.waitForTimeout(2000);
        
        console.log('🎬 6. 에러 케이스 시연...');
        // 뒤로 가기해서 이메일 단계로
        await page.click('.back-button');
        await page.waitForTimeout(1000);
        await page.click('.back-button');
        await page.waitForTimeout(1000);
        
        // 잘못된 이메일 형식 입력
        await page.fill('input[type="email"]', 'invalid-email');
        await page.waitForTimeout(2000);
        
        // 올바른 이메일로 수정
        await page.fill('input[type="email"]', 'test@example.com');
        await page.waitForTimeout(2000);
        
        console.log('\n🎉 동영상 녹화가 완료되었습니다!');
        console.log(`📁 저장 위치: ${videosDir}`);
        
    } catch (error) {
        console.error('❌ 동영상 녹화 중 오류 발생:', error);
    } finally {
        // 컨텍스트를 닫기 전에 잠시 대기 (동영상 저장 완료 대기)
        await page.waitForTimeout(2000);
        await context.close();
        await browser.close();
    }
}

// 스크립트 실행
captureVideo().catch(console.error);
