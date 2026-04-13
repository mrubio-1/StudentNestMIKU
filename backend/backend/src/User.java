public class User
{
    private String name;
    private String email;
    private String password;
    private boolean verified;

    public User(String n, String e, String p)
    {
        name = n;
        email = e;
        password = p;
        verified = false;
    }

    public boolean checkSchoolEmail()
    {
        if (email == null)
        {
            return false;
        }

        if (email.contains("@lsu.edu"))
        {
            return true;
        }
        else
        {
            return false;
        }
    }

    public void setVerifiedTrue()
    {
        verified = true;
    }

    public String getName()
    {
        return name;
    }

    public String getEmail()
    {
        return email;
    }

    public boolean getVerified()
    {
        return verified;
    }

    public void changeName(String newName)
    {
        name = newName;
    }

    public void changeEmail(String newEmail)
    {
        email = newEmail;
    }
}