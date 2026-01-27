#!/bin/bash

HEADER_FILE="src/components/Header.jsx"

echo "Analyzing $HEADER_FILE..."

# Show current profile-related code
echo -e "\n=== Current User/Profile Code ==="
awk '/user/ || /profile/ || /avatar/ || /User/ || /Profile/ { 
    for(i=NR-2; i<=NR+10; i++) if(i>0) {
        printf "%-4d: %s\n", i, lines[i]
    }
    print "---"
}' "$HEADER_FILE"

# Apply common fixes
echo -e "\nApplying fixes..."

# 1. Reduce font sizes
sed -i 's/text-lg/text-sm/g' "$HEADER_FILE"
sed -i 's/text-xl/text-base/g' "$HEADER_FILE"

# 2. Increase profile picture size
sed -i 's/w-8 h-8/w-12 h-12/g' "$HEADER_FILE"
sed -i 's/w-10 h-10/w-12 h-12/g' "$HEADER_FILE"
sed -i 's/w-6 h-6/w-12 h-12/g' "$HEADER_FILE"

# 3. Make profile picture circular
sed -i 's/rounded-md/rounded-full/g' "$HEADER_FILE"
sed -i 's/rounded-lg/rounded-full/g' "$HEADER_FILE"
sed -i 's/rounded-sm/rounded-full/g' "$HEADER_FILE"

# 4. Add object-cover and border
sed -i 's/className="[^"]*rounded-full[^"]*"/& object-cover border-2 border-gray-200/g' "$HEADER_FILE"

# 5. Adjust spacing
sed -i 's/ml-2/gap-3/g' "$HEADER_FILE"
sed -i 's/ml-3/gap-3/g' "$HEADER_FILE"
sed -i 's/ml-4/gap-3/g' "$HEADER_FILE"

# 6. Update flex container
sed -i 's/flex items-center/flex items-center gap-3/g' "$HEADER_FILE"

echo -e "\n=== After Fixes ==="
echo "Check the profile section has:"
echo "- text-sm or text-base for name"
echo "- w-12 h-12 for profile picture"
echo "- rounded-full for circular shape"
echo "- object-cover and border-2 border-gray-200"
echo "- gap-3 for spacing"
