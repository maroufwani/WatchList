function Form() {
    return (
        <div className="container">
            <form action="">
                <div className="mb-3">
                    <label htmlFor="exampleFormControlInput1" className="mb-1 d-block">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        id="exampleFormControlInput1"
                        placeholder="name@example.com"
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="inputPassword5" className="mb-1 d-block">
                        Password
                    </label>
                    <input
                        type="password"
                        id="inputPassword5"
                        className="form-control"
                    />
                    <div id="passwordHelpBlock" className="text-small text-muted mt-1">
                        Your password must be 8-20 characters long, contain letters and numbers, and
                        must not contain spaces, special characters, or emoji.
                    </div>
                </div>
                <button type="button" className="btn">
                    Login
                </button>

            </form>
        </div>
    );
}

export default Form;