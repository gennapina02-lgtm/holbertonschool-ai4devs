import java.util.Arrays;
import java.util.List;

public class Bug4 {
    public static void main(String[] args) {
        List<String> task = Arrays.asList(
            "Read", "Practice", "Review", "Submit"
        );

        for (int i = 0; i < task.size(); i++) {
            System.out.println(task.get(i));
        }

        assert task.size() == 4;
        assert task.get(3).equals("Submit");
    }
}
