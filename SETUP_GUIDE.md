# 소월 베이커리 카페 - 백엔드 설정 가이드

이 가이드는 Supabase 백엔드와 Vercel 배포를 위한 단계별 설정 방법을 설명합니다.

---

## 📋 목차

1. [Supabase 프로젝트 생성](#1-supabase-프로젝트-생성)
2. [데이터베이스 테이블 생성](#2-데이터베이스-테이블-생성)
3. [인증 설정](#3-인증-설정)
4. [Row Level Security (RLS) 설정](#4-row-level-security-rls-설정)
5. [환경변수 설정](#5-환경변수-설정)
6. [Vercel 배포](#6-vercel-배포)

---

## 1. Supabase 프로젝트 생성

### 1.1 Supabase 가입 및 프로젝트 생성

1. [Supabase](https://supabase.com)에 접속하여 계정을 생성합니다.
2. **New Project** 버튼을 클릭합니다.
3. 다음 정보를 입력합니다:
   - **Name**: `sowol-bakery` (원하는 이름)
   - **Database Password**: 강력한 비밀번호 설정 (기억해 두세요!)
   - **Region**: `Northeast Asia (Seoul)` 권장
4. **Create new project** 클릭 후 2-3분 대기합니다.

### 1.2 API 키 확인

1. 좌측 메뉴에서 **Settings** → **API**로 이동합니다.
2. 다음 두 가지 값을 복사해 둡니다:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGciOiJI...` (긴 문자열)

---

## 2. 데이터베이스 테이블 생성

### 2.1 SQL Editor 열기

1. 좌측 메뉴에서 **SQL Editor**를 클릭합니다.
2. **New query** 버튼을 클릭합니다.

### 2.2 테이블 생성 SQL 실행

아래 SQL 코드를 복사하여 SQL Editor에 붙여넣고 **Run** 버튼을 클릭합니다:

```sql
-- Hero Images 테이블
CREATE TABLE IF NOT EXISTS hero_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section TEXT NOT NULL UNIQUE CHECK (section IN ('about', 'menu', 'shop')),
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu Items 테이블
CREATE TABLE IF NOT EXISTS menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  eng_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  image_url TEXT NOT NULL,
  clip_path TEXT DEFAULT 'none',
  border_radius TEXT DEFAULT '0',
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Closed Days 테이블 (휴무일 관리)
CREATE TABLE IF NOT EXISTS closed_days (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL UNIQUE,
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Site Settings 테이블 (사이트 설정)
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 기본 히어로 이미지 데이터 삽입
INSERT INTO hero_images (section, image_url) VALUES
  ('about', 'https://images.unsplash.com/photo-1641394535269-dbea1fa94ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'),
  ('menu', 'https://images.unsplash.com/photo-1685216680010-2b27c3ec9252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'),
  ('shop', 'https://images.unsplash.com/photo-1605474621663-7ed81a1dcd55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')
ON CONFLICT (section) DO NOTHING;

-- 기본 메뉴 아이템 데이터 삽입
INSERT INTO menu_items (name, eng_name, price, image_url, clip_path, border_radius, display_order) VALUES
  ('천연 발효종', 'Levain Sourdough', 8500, 'https://images.unsplash.com/photo-1767065887079-2df64aae8ace?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2670', 'polygon(0 0, 100% 0, 100% 85%, 95% 88%, 90% 85%, 85% 88%, 80% 85%, 75% 88%, 70% 85%, 65% 88%, 60% 85%, 55% 88%, 50% 85%, 45% 88%, 40% 85%, 35% 88%, 30% 85%, 25% 88%, 20% 85%, 15% 88%, 10% 85%, 5% 88%, 0 85%)', '0', 0),
  ('크루아상', 'French Butter Croissant', 4200, 'https://images.unsplash.com/photo-1751151856149-5ebf1d21586a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2574', 'none', '30% 70% 70% 30% / 30% 30% 70% 70%', 1),
  ('바게트', 'Classic Baguette', 4500, 'https://images.unsplash.com/photo-1642011951448-4d53556c10da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', 'none', '200px 200px 0 0', 2),
  ('뺑 오 쇼콜라', 'Pain au Chocolat', 4800, 'https://images.unsplash.com/photo-1723985007381-b3dd779fb8ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', 'polygon(10% 0, 100% 0, 100% 100%, 0 100%, 0 10%)', '0', 3),
  ('프레첼', 'Dark Chocolate Pretzel', 5000, 'https://images.unsplash.com/photo-1736098947753-2f827b34b17b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', 'none', '50% 50% 50% 50% / 60% 60% 40% 40%', 4);
```

✅ 성공 메시지가 나타나면 테이블 생성이 완료된 것입니다.

---

## 3. 인증 설정

### 3.1 관리자 계정 생성

1. 좌측 메뉴에서 **Authentication** → **Users**로 이동합니다.
2. **Add user** → **Create new user** 클릭합니다.
3. 다음 정보를 입력합니다:
   - **Email**: 관리자 이메일 (예: `admin@sowol.com`)
   - **Password**: 강력한 비밀번호
   - **Auto Confirm User**: ✅ 체크
4. **Create user** 클릭합니다.

> ⚠️ **중요**: 이 이메일과 비밀번호가 관리자 페이지 로그인에 사용됩니다.

---

## 4. Row Level Security (RLS) 설정

### 4.1 RLS 정책 설정

보안을 위해 RLS를 설정합니다. SQL Editor에서 다음 코드를 실행합니다:

```sql
-- RLS 활성화
ALTER TABLE hero_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE closed_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 읽기 가능 (공개 데이터)
CREATE POLICY "Anyone can view hero_images" ON hero_images
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view active menu_items" ON menu_items
  FOR SELECT USING (is_active = true);

CREATE POLICY "Anyone can view closed_days" ON closed_days
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view site_settings" ON site_settings
  FOR SELECT USING (true);

-- 인증된 사용자만 수정 가능 (관리자)
CREATE POLICY "Authenticated users can insert hero_images" ON hero_images
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update hero_images" ON hero_images
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage menu_items" ON menu_items
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage closed_days" ON closed_days
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage site_settings" ON site_settings
  FOR ALL USING (auth.role() = 'authenticated');
```

---

## 5. 환경변수 설정

### 5.1 로컬 개발 환경

프로젝트 루트에 `.env` 파일을 생성합니다:

```bash
# .env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> 💡 **Tip**: `.env.example` 파일을 복사하여 `.env`로 이름을 변경하고, 값을 수정하세요.

### 5.2 값 확인 방법

1. Supabase Dashboard → **Settings** → **API**
2. **Project URL**과 **anon public** 키를 복사합니다.

---

## 6. Vercel 배포

### 6.1 GitHub 연결

1. 프로젝트를 GitHub 저장소에 push합니다.
2. [Vercel](https://vercel.com)에 로그인합니다.
3. **Add New** → **Project** 클릭합니다.
4. GitHub 저장소를 선택합니다.

### 6.2 환경변수 설정

1. **Environment Variables** 섹션에서 다음 변수를 추가합니다:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | `https://your-project-id.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJI...` |

2. **Deploy** 버튼을 클릭합니다.

### 6.3 배포 완료

- 배포가 완료되면 `https://your-project.vercel.app` 주소로 접속할 수 있습니다.
- `/login` 경로로 접속하여 관리자 로그인을 테스트합니다.

---

## 🎉 설정 완료!

축하합니다! 이제 소월 베이커리 카페 웹사이트가 완전히 작동합니다.

### 관리자 기능

- **로그인**: `/login` 경로에서 관리자 계정으로 로그인
- **관리자 페이지**: `/admin` 경로에서 콘텐츠 관리
  - 히어로 이미지 변경
  - 메뉴 아이템 추가/수정/삭제

### 문제 해결

**Q: 로그인이 안 됩니다.**
- Supabase Authentication에서 사용자가 생성되었는지 확인하세요.
- Auto Confirm이 체크되어 있었는지 확인하세요.

**Q: 데이터가 표시되지 않습니다.**
- 브라우저 개발자 도구의 Console에서 오류를 확인하세요.
- 환경변수가 올바르게 설정되었는지 확인하세요.

**Q: 관리자 페이지에서 저장이 안 됩니다.**
- RLS 정책이 올바르게 설정되었는지 확인하세요.
- 로그인 상태인지 확인하세요.

---

## 📞 추가 지원

더 많은 정보는 [Supabase 문서](https://supabase.com/docs)와 [Vercel 문서](https://vercel.com/docs)를 참조하세요.
