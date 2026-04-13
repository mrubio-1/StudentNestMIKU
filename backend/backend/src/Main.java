public class Main
{
    public static void main(String[] args)
    {
        User u1 = new User("Kamari", "test@lsu.edu", "pass123");

        if (u1.checkSchoolEmail())
        {
            System.out.println("LSU email accepted");
        }
        else
        {
            System.out.println("Invalid email");
        }

        u1.setVerifiedTrue();

        System.out.println("User verified? " + u1.getVerified());
    }
}