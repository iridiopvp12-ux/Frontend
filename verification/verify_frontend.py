from playwright.sync_api import sync_playwright, expect
import time

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 720})
        page = context.new_page()

        # 1. Login Page
        try:
            print("Navigating to Login Page...")
            page.goto("http://localhost:5173", timeout=10000)
            
            # Wait for content to load
            page.wait_for_timeout(2000) 
            
            # Take Screenshot of Login
            page.screenshot(path="verification/1_login_page.png")
            print("Login Page Screenshot Taken")

            # Perform Login
            page.fill("input[type=email]", "admin@omnidesk.com")
            page.fill("input[type=password]", "password")
            page.click("button:has-text('Entrar no Sistema')")
            
            # 2. Chat View (Default)
            print("Navigating to Chat View...")
            page.wait_for_timeout(2000)
            expect(page.get_by_text("Conversas")).to_be_visible()
            page.screenshot(path="verification/2_chat_view.png")
            print("Chat View Screenshot Taken")

            # 3. Kanban View
            print("Navigating to Kanban View...")
            page.click("button[title='Chamados']")
            page.wait_for_timeout(2000)
            expect(page.get_by_text("Central de Chamados")).to_be_visible()
            page.screenshot(path="verification/3_kanban_view.png")
            print("Kanban View Screenshot Taken")

            # 4. User Management
            print("Navigating to User Management...")
            page.click("button[title='Equipe']")
            page.wait_for_timeout(2000)
            expect(page.get_by_text("Gestão de Equipe")).to_be_visible()
            page.screenshot(path="verification/4_admin_view.png")
            print("Admin View Screenshot Taken")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_frontend()
