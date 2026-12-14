# Bug 3: Runtime exception
# Intended: Find and print a user's email adress by username.

users = {
    "maya": "maya@example.com",
    "leo": "leo@example.com",
    "sam": "sam@example.com",
}


def get_email(username):
    email = users[username]
    return email


requested_user = "nina"

print("Email:", get email(requested_user))
