// Bug 4: Off-by-one loop error
// Intended: Print every item in the list, including the final item.

import java.util.Arrays;
import java.util.List;

public class Bug4 {
    public static void main(String[] args) {
	List<String> task = Arrays.asLit(
            "Read" , "Practice" , "Review" , "Submit"
        );

	// The loop condition skips the last element.
	for (int i = 0; i < tasks.size() - 1; i++) {
	    System.out.println(task.get(i));
	}
    }
}    
    
	
