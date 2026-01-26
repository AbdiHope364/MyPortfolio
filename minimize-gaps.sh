#!/bin/bash

echo "Minimizing gaps in all components..."

# Reduce spacing in About component
sed -i '
s/section-padding/py-8 px-4/g
s/mb-16/mb-6/g
s/mb-6/mb-3/g
s/space-y-8/space-y-3/g
s/space-y-6/space-y-2/g
s/space-y-4/space-y-1.5/g
s/p-8/p-4/g
s/p-6/p-3/g
s/gap-12/gap-4/g
s/gap-8/gap-3/g
s/gap-6/gap-2/g
s/gap-4/gap-1.5/g
s/mt-16/mt-6/g
s/mt-8/mt-4/g
s/mb-8/mb-3/g
' src/components/About.jsx

# Reduce spacing in Skills component
sed -i '
s/section-padding/py-8 px-4/g
s/mb-16/mb-6/g
s/space-y-4/space-y-1.5/g
s/p-6/p-3/g
s/gap-8/gap-3/g
s/mb-6/mb-3/g
' src/components/Skills.jsx

# Reduce spacing in Projects component
sed -i '
s/section-padding/py-8 px-4/g
s/mb-16/mb-6/g
s/gap-8/gap-3/g
s/gap-6/gap-2/g
s/mb-8/mb-3/g
s/p-8/p-4/g
s/p-6/p-3/g
s/mt-16/mt-6/g
' src/components/Projects.jsx

# Reduce spacing in Contact component
sed -i '
s/section-padding/py-8 px-4/g
s/mb-16/mb-6/g
s/space-y-8/space-y-3/g
s/space-y-6/space-y-2/g
s/gap-12/gap-4/g
s/p-8/p-4/g
s/p-6/p-3/g
s/mt-16/mt-6/g
' src/components/Contact.jsx

# Reduce spacing in Footer component
sed -i '
s/py-8/py-3/g
s/space-y-6/space-y-2/g
s/mt-8/mt-3/g
s/pt-8/pt-3/g
' src/components/Footer.jsx

echo "All gaps minimized!"
