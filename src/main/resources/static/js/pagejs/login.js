(() => {
    'use strict';

    const SELECTORS = {
        form: '#loginForm',
        email: '#email',
        password: '#password',
        errorBlock: '#error_block'
    };

    // Clear local storage on page load (intentional behavior preserved)
    localStorage.clear();

    /**
     * Handle login form submission
     * @param {Event} event
     */
    const handleLoginSubmit = (event) => {
        event.preventDefault();

        const $email = $(SELECTORS.email);
        const $password = $(SELECTORS.password);

        const isValid =
            NotAllowedNullVal($email, 'Email', SELECTORS.errorBlock) &&
            NotAllowedNullVal($password, 'Password', SELECTORS.errorBlock);

        if (!isValid) {
            return;
        }

        const credentials = {
            username: $email.val().trim(),
            password: $password.val()
        };

        const loginUrl = `${server_url}auth/signin`;
        console.log(loginUrl);

        $.ajax({
            type: 'POST',
            url: loginUrl,
            contentType: 'application/json',
            data: JSON.stringify(credentials),
            success: (response) => {
                console.log('Login success:', response);

                try {
                    const { userId, username, role, accessToken } = response.payload;

                    localStorage.setItem('userId', userId);
                    localStorage.setItem('username', username);
                    localStorage.setItem('role', role);
                    localStorage.setItem('accessToken', accessToken);

                    window.location.href = `${contextPath}index`;
                } catch (error) {
                    console.error('LocalStorage error:', error);
                    $(SELECTORS.errorBlock).text(
                        'Login succeeded but failed to store user data.'
                    );
                }
            },
            error: (xhr) => {
                console.error('Login failed:', xhr);
                ajaxerrormsg(xhr);
            }
        });
    };

    // Attach submit handler
    $(SELECTORS.form).on('submit', handleLoginSubmit);

})();
