from selenium import webdriver
from selenium.webdriver.chrome.options import Options

def get_redirect_chain(url):
    try:
        options = Options()
        options.add_argument("--headless")

        driver = webdriver.Chrome(options=options)
        driver.get(url)

        final_url = driver.current_url
        driver.quit()

        return final_url

    except:
        return url
        