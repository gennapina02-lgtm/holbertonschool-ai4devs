users = {
    "maya": "maya@example.com",
    "leo": "leo@example.com",
    "sam": "sam@example.com",
}


def get_email(username):
    email = users.get(username)

    if email is None:
        return "User not found"

    return email


requested_user = "nina"

print("Email:", get_email(requested_user))

assert get_email("maya") == "maya@example.com"
assert get_email("leo") == "leo@example.com"
assert get_email("nina") == "User not found"
